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
 * A photo for a post with no image of its own (Tal, 29 Nov 2026: news needs pictures). Always one of
 * our own Singapore 2026 stage photos, chosen by the post's tags, and captioned as ours so it never
 * reads as a picture from the story.
 */
const TOPIC_PHOTOS: { tags: string[]; id: string; alt: string; position?: string }[] = [
  { tags: ['payments', 'agentic-payments', 'agentic-commerce', 'stablecoins', 'wallets'], id: 'agentic-payments-panel', alt: 'The Agentic Payments panel on stage in Singapore' },
  { tags: ['banking', 'identity', 'regulation', 'compliance'], id: 'agentic-banking-panel', alt: 'The Agentic Banking panel on stage in Singapore', position: '30% 50%' },
  { tags: ['trading', 'markets', 'tokenisation', 'prediction-markets'], id: 'agentic-trading-panel', alt: 'The Agentic Trading panel on stage in Singapore' },
  { tags: ['capital', 'investment', 'venture'], id: 'agentic-capital-panel', alt: 'The Agentic Capital panel on the Singapore stage', position: '50% 46%' },
];
const DEFAULT_PHOTO = { id: 'opening-keynote', alt: 'The Agentic Finance stage in Singapore', position: '62% 35%' };

export type PostImage = { src: string; alt: string; credit?: string; position?: string; ours?: boolean };

export function postImage(post: DailyPost): PostImage {
  if (post.image) return post.image;
  const match = TOPIC_PHOTOS.find((t) => post.tags.some((tag) => t.tags.includes(tag))) ?? DEFAULT_PHOTO;
  return {
    src: `/images/singapore-2026/${match.id}.webp`,
    alt: match.alt,
    credit: 'Photo: Agentic Finance Singapore 2026',
    position: match.position,
    ours: true,
  };
}
