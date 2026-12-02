import fs from 'node:fs';
import path from 'node:path';

/**
 * Daily articles: one JSON file per article in src/content/daily/, written by
 * the Wire's "Add to website" action (format in docs/daily-article.md). Every
 * file is validated at build time; an invalid file fails the build with its
 * name, so nothing half-formed reaches the site.
 */
export type DailyPost = {
  title: string;
  slug: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Two to four sentences in our own words. */
  summary: string;
  /** One sentence. */
  whyItMatters: string;
  sourceName: string;
  sourceUrl: string;
  tags: string[];
  draft: boolean;
  /** Order within a day: 1 is the day's lead story (the Wire's top pick). Defaults to after ranked posts. */
  rank?: number;
  /** Only images we own or license. */
  image?: { src: string; alt: string; credit?: string };
};

/** How many posts the home page news block lists. */
export const NEWS_COUNT = 3;
/** The home hero lists the latest news only while the newest post is younger than this (Tal: 7 days). */
export const HERO_NEWS_FRESH_MS = 7 * 24 * 60 * 60 * 1000;
export const BLOG_PAGE_SIZE = 12;

const DIR = path.join(process.cwd(), 'src/content/daily');

/** No em or en dashes in copy: spaced dashes become commas, others hyphens. */
const noLongDashes = (s: string) => s.replace(/\s+[—–]\s+/g, ', ').replace(/[—–]/g, '-');

function fail(file: string, msg: string): never {
  throw new Error(`src/content/daily/${file}: ${msg}`);
}

function text(file: string, entry: Record<string, unknown>, key: string, max: number): string {
  const v = entry[key];
  if (typeof v !== 'string' || !v.trim()) fail(file, `"${key}" is required`);
  if (v.length > max) fail(file, `"${key}" is longer than ${max} characters`);
  return noLongDashes(v.trim());
}

function parse(file: string): DailyPost {
  let entry: Record<string, unknown>;
  try {
    entry = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  } catch (e) {
    fail(file, `not valid JSON (${(e as Error).message})`);
  }
  const slug = text(file, entry, 'slug', 90);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(file, '"slug" must be lowercase words joined by hyphens');
  if (slug === 'page') fail(file, '"page" is reserved for the blog pagination');
  const date = text(file, entry, 'date', 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) fail(file, '"date" must be YYYY-MM-DD');
  const sourceUrl = text(file, entry, 'sourceUrl', 600);
  if (!/^https:\/\/[^\s]+$/.test(sourceUrl)) fail(file, '"sourceUrl" must be an https:// link');
  const tags = entry.tags ?? [];
  if (!Array.isArray(tags) || tags.some((t) => typeof t !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t))) {
    fail(file, '"tags" must be a list of lowercase-hyphenated words');
  }
  if (entry.draft !== undefined && typeof entry.draft !== 'boolean') fail(file, '"draft" must be true or false');
  let image: DailyPost['image'];
  if (entry.image !== undefined) {
    const img = entry.image as Record<string, unknown>;
    if (typeof img?.src !== 'string' || !img.src.startsWith('/images/') || typeof img.alt !== 'string' || !img.alt.trim()) {
      fail(file, '"image" needs a "src" under /images/ and an "alt" text');
    }
    if (!fs.existsSync(path.join(process.cwd(), 'public', img.src))) fail(file, `image ${img.src} is not in public/`);
    image = { src: img.src, alt: noLongDashes(img.alt), credit: typeof img.credit === 'string' ? img.credit : undefined };
  }
  return {
    title: text(file, entry, 'title', 140),
    slug,
    date,
    summary: text(file, entry, 'summary', 900),
    whyItMatters: text(file, entry, 'whyItMatters', 300),
    sourceName: text(file, entry, 'sourceName', 80),
    sourceUrl,
    tags: tags as string[],
    draft: entry.draft === true,
    rank: typeof entry.rank === 'number' && entry.rank > 0 ? entry.rank : undefined,
    image,
  };
}

let cache: DailyPost[] | undefined;

/**
 * Published posts, newest first. Drafts and future-dated posts appear in
 * development only; the daily build publishes a post on its date.
 */
export function getPosts(): DailyPost[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')) : [];
  const all = files.map(parse);
  const seen = new Set<string>();
  for (const p of all) {
    if (seen.has(p.slug)) throw new Error(`src/content/daily: the slug "${p.slug}" is used twice`);
    seen.add(p.slug);
  }
  const dev = process.env.NODE_ENV !== 'production';
  cache = all
    .filter((p) => dev || (!p.draft && postTime(p) <= Date.now()))
    .sort((a, b) => b.date.localeCompare(a.date) || (a.rank ?? 99) - (b.rank ?? 99) || a.title.localeCompare(b.title));
  return cache;
}

export function getPost(slug: string): DailyPost | undefined {
  return getPosts().find((p) => p.slug === slug);
}

/** Midnight UTC of the post's date, as a timestamp. */
export const postTime = (p: DailyPost) => Date.parse(`${p.date}T00:00:00Z`);

/** The 3 latest posts for the home hero, or none when nothing is new in 7 days (the hero then shows the next event). */
export function getHeroNews(): DailyPost[] {
  const posts = getPosts().slice(0, NEWS_COUNT);
  return posts.length && Date.now() - postTime(posts[0]) < HERO_NEWS_FRESH_MS ? posts : [];
}

/** Two posts sharing the most tags, then the most recent. */
export function relatedPosts(post: DailyPost, count = 2): DailyPost[] {
  return getPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, shared: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.shared - a.shared || b.p.date.localeCompare(a.p.date))
    .slice(0, count)
    .map((x) => x.p);
}

export function blogPageCount(): number {
  return Math.max(1, Math.ceil(getPosts().length / BLOG_PAGE_SIZE));
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatPostDate = (p: DailyPost) => dateFormat.format(new Date(postTime(p)));

/**
 * A photo for a post with no image of its own (Tal, 29 Nov 2026: news needs pictures; Guy: more
 * variety). Always one of our own event photos, captioned with its event so it never reads as a
 * picture from the story. Each topic has a pool; posts are assigned newest first, taking the least
 * used photo of their pool, and no photo repeats within four posts in a row.
 */
type Photo = { src: string; alt: string; credit: string; position?: string };
const SG = 'Photo: Agentic Finance Singapore 2026';
const PHOTOS: Record<string, Photo> = {
  payments: { src: '/images/singapore-2026/agentic-payments-panel.webp', alt: 'The Agentic Payments panel on stage in Singapore', credit: SG },
  banking: { src: '/images/singapore-2026/agentic-banking-panel.webp', alt: 'The Agentic Banking panel on stage in Singapore', credit: SG, position: '30% 50%' },
  capital: { src: '/images/singapore-2026/agentic-capital-panel.webp', alt: 'The Agentic Capital panel on the Singapore stage', credit: SG, position: '50% 46%' },
  trading: { src: '/images/singapore-2026/agentic-trading-panel.webp', alt: 'The Agentic Trading panel on stage in Singapore', credit: SG },
  tradingSpeaker: { src: '/images/singapore-2026/cj-hetherington-stage.webp', alt: 'A speaker on the Agentic Trading panel in Singapore', credit: SG, position: '55% 35%' },
  keynote: { src: '/images/singapore-2026/opening-keynote.webp', alt: 'The opening of the day on the Agentic Finance stage in Singapore', credit: SG, position: '62% 35%' },
  networking: { src: '/images/singapore-2026/networking-floor.webp', alt: 'Delegates in conversation on the networking floor in Singapore', credit: SG, position: '45% 40%' },
  introductions: { src: '/images/singapore-2026/curated-introductions.webp', alt: 'Delegates being introduced on the floor in Singapore', credit: SG, position: '50% 40%' },
  media: { src: '/images/singapore-2026/media-on-site.webp', alt: 'A camera on the speakers on the Singapore stage', credit: SG, position: '45% 50%' },
  interview: { src: '/images/singapore-2026/interview-capture.webp', alt: 'A speaker filmed at the Agentic Finance backdrop in Singapore', credit: SG, position: '40% 40%' },
  oddsSingapore: { src: '/images/singapore-2026/the-odds-welcome.webp', alt: 'The host opening The Odds stage in Singapore', credit: 'Photo: The Odds, Singapore 2026', position: '50% 30%' },
  oddsStage: { src: '/images/more-and-more/the-odds-stage.webp', alt: 'A speaker addressing a standing-room crowd at The Odds in Paris', credit: 'Photo: The Odds, Paris 2026' },
  oddsPanel: { src: '/images/more-and-more/the-odds-panel.webp', alt: 'A six-person panel at The Odds in Paris', credit: 'Photo: The Odds, Paris 2026' },
  oddsRoom: { src: '/images/more-and-more/the-odds-room.webp', alt: 'A packed room facing a panel at The Odds in Paris', credit: 'Photo: The Odds, Paris 2026' },
  abuDhabi: { src: '/images/more-and-more/web2toweb3-session.webp', alt: 'A seated session at the Web2 to Web3 Summit in Abu Dhabi', credit: 'Photo: Web2 to Web3, Abu Dhabi 2025' },
  hub71: { src: '/images/more-and-more/hub71-networking.jpg', alt: 'Delegates networking at Hub71 in Abu Dhabi', credit: 'Photo: Web2 to Web3, Abu Dhabi 2025' },
};
const POOLS: { tags: string[]; photos: string[] }[] = [
  { tags: ['payments', 'agentic-payments', 'agentic-commerce', 'stablecoins', 'wallets'], photos: ['payments', 'capital', 'networking', 'oddsPanel', 'interview', 'keynote', 'hub71'] },
  { tags: ['banking', 'identity', 'regulation', 'compliance'], photos: ['banking', 'abuDhabi', 'introductions', 'oddsStage', 'media', 'keynote'] },
  { tags: ['trading', 'markets', 'tokenisation', 'prediction-markets'], photos: ['trading', 'tradingSpeaker', 'oddsSingapore', 'oddsRoom', 'capital'] },
];
const DEFAULT_POOL = ['keynote', 'networking', 'oddsRoom', 'hub71', 'introductions', 'media', 'interview'];

export type PostImage = {
  src: string;
  alt: string;
  credit?: string;
  position?: string;
  ours?: boolean;
  /** Loaded from the publisher's site (their article's share image); `fallback` shows if it fails to load. */
  remote?: boolean;
  fallback?: PostImage;
};

/**
 * The share image each post's source article publishes (Guy, 2 Dec 2026: use the publisher's own
 * picture, credited). Found by scripts/fetch-source-images.mjs; null means none, or only a logo.
 */
const SOURCE_IMAGES_FILE = path.join(process.cwd(), 'src/content/source-images.json');
let sourceImages: Record<string, { src: string } | null> | undefined;
function sourceImage(slug: string): string | undefined {
  if (!sourceImages) {
    try {
      sourceImages = JSON.parse(fs.readFileSync(SOURCE_IMAGES_FILE, 'utf8'));
    } catch {
      sourceImages = {};
    }
  }
  const src = sourceImages?.[slug]?.src;
  return src && /^https:\/\//.test(src) ? src : undefined;
}

let assigned: Map<string, string> | null = null;
function assignPhotos() {
  const map = new Map<string, string>();
  const used: Record<string, number> = {};
  const recent: string[] = [];
  for (const post of getPosts().filter((p) => !p.image)) {
    const pool = POOLS.find((x) => post.tags.some((t) => x.tags.includes(t)))?.photos ?? DEFAULT_POOL;
    const candidates = [...pool, ...Object.keys(PHOTOS).filter((k) => !pool.includes(k))];
    const pick = candidates
      .map((k, i) => ({ k, score: (recent.includes(k) ? 1000 : 0) + (used[k] ?? 0) * 10 + (pool.includes(k) ? i : 100 + i) }))
      .sort((a, b) => a.score - b.score)[0].k;
    map.set(post.slug, pick);
    used[pick] = (used[pick] ?? 0) + 1;
    recent.push(pick);
    if (recent.length > 4) recent.shift();
  }
  return map;
}

/** Our own image if the post has one; else the publisher's share image, credited; else one of our event photos. */
export function postImage(post: DailyPost): PostImage {
  if (post.image) return post.image;
  assigned ??= assignPhotos();
  const key = assigned.get(post.slug) ?? DEFAULT_POOL[post.slug.length % DEFAULT_POOL.length];
  const ours: PostImage = { ...PHOTOS[key], ours: true };
  const remote = sourceImage(post.slug);
  if (!remote) return ours;
  return { src: remote, alt: `Image from the ${post.sourceName} article`, credit: `Image: ${post.sourceName}`, remote: true, fallback: ours };
}
