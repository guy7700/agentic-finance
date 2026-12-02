// Finds the share image (og:image / twitter:image) each news post's source article publishes, so the
// news cards can show the publisher's own picture, credited to them (Guy, 2 Dec 2026). The picture
// is loaded from the publisher's site, never copied here. Results go to src/content/source-images.json
// (slug → { src } or null when there is none or it is only a logo). A post already in that file is
// not looked up again; set its entry to null by hand to keep our own photo on it.
// Runs before every build and never fails it: a post whose source can't be reached keeps our photo.
//
//   node scripts/fetch-source-images.mjs          look up posts not yet in the file
//   node scripts/fetch-source-images.mjs --all    look every post up again

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DAILY = path.join(ROOT, 'src/content/daily');
const OUT = path.join(ROOT, 'src/content/source-images.json');
const CACHE = path.join(ROOT, '.cache/source-images.json');
const ALL = process.argv.includes('--all');
const UA = 'Mozilla/5.0 (compatible; AgenticFinanceNews/1.0; +https://agentic-finance.live/live/news/)';
const REFERER = 'https://agentic-finance.live/';
const TIMEOUT_MS = 15000;

/** Site-wide share images (a logo or the outlet's default card) say nothing about the story; judged by file name. */
const GENERIC = /(logo|default|placeholder|fallback|site[-_]?image|(^|[-_])og[-_.]|og[-_]?image|share[-_]?image)/i;

const readJson = (f) => {
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {
    return null;
  }
};

async function get(url, init = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { redirect: 'follow', signal: ctrl.signal, ...init, headers: { 'user-agent': UA, ...init.headers } });
  } finally {
    clearTimeout(t);
  }
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#0?38;/g, '&').replace(/&quot;/g, '"').replace(/&#x2F;/gi, '/');

/** The page's og:image, else twitter:image, as an absolute https URL. */
function shareImage(html, pageUrl) {
  const metas = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const key of ['og:image:secure_url', 'og:image', 'og:image:url', 'twitter:image', 'twitter:image:src']) {
    for (const m of metas) {
      const name = m.match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
      const content = m.match(/\bcontent\s*=\s*["']([^"']+)["']/i)?.[1];
      if (name !== key || !content) continue;
      try {
        const u = new URL(decode(content.trim()), pageUrl);
        if (u.protocol === 'http:') u.protocol = 'https:';
        return u.toString();
      } catch {
        /* not a URL */
      }
    }
  }
  return null;
}

/** The image must load for a visitor arriving from our site (some outlets block other sites). */
async function loads(src) {
  try {
    const res = await get(src, { headers: { referer: REFERER, accept: 'image/*' } });
    const type = res.headers.get('content-type') ?? '';
    await res.body?.cancel();
    return res.ok && type.startsWith('image/');
  } catch {
    return false;
  }
}

async function lookUp(post) {
  try {
    const res = await get(post.sourceUrl, { headers: { accept: 'text/html' } });
    if (!res.ok) return undefined; // try again next build
    const src = shareImage(await res.text(), res.url || post.sourceUrl);
    if (!src || GENERIC.test(new URL(src).pathname.split('/').pop() ?? '')) return null;
    return (await loads(src)) ? { src } : null;
  } catch {
    return undefined;
  }
}

async function main() {
  const known = ALL ? {} : { ...(readJson(CACHE) ?? {}), ...(readJson(OUT) ?? {}) };
  const posts = (fs.existsSync(DAILY) ? fs.readdirSync(DAILY) : [])
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJson(path.join(DAILY, f)))
    .filter((p) => p?.slug && typeof p.sourceUrl === 'string');

  const out = {};
  const todo = posts.filter((p) => !(p.slug in known));
  const found = await Promise.all(todo.map(async (p) => [p.slug, await lookUp(p)]));
  for (const p of posts) if (p.slug in known) out[p.slug] = known[p.slug];
  for (const [slug, v] of found) if (v !== undefined) out[slug] = v;

  const sorted = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
  fs.writeFileSync(OUT, `${JSON.stringify(sorted, null, 2)}\n`);
  fs.mkdirSync(path.dirname(CACHE), { recursive: true });
  fs.writeFileSync(CACHE, JSON.stringify(sorted));
  const shown = Object.values(sorted).filter(Boolean).length;
  console.log(`source images: ${todo.length} looked up, ${shown} of ${posts.length} posts show the publisher's image`);
}

main().catch((e) => console.warn(`source images: skipped (${e.message})`));
