// Fetches the public RSS/Atom feeds in src/data/headline-feeds.mjs, merges them into
// src/content/headlines.json for /live/headlines. Runs before every build (npm run build), so the
// daily scheduled deploy refreshes it. It never fails the build: a feed that is down keeps its last
// good items (from the CI cache, .cache/headlines.json, or the committed snapshot).
//
//   node scripts/fetch-headlines.mjs           refresh the headlines
//   node scripts/fetch-headlines.mjs --check   test every feed, disabled ones included, and change nothing

import fs from 'node:fs';
import path from 'node:path';
import {
  HEADLINES_MAX,
  HEADLINES_PER_SOURCE,
  HEADLINES_RESERVED,
  HEADLINE_EXCERPT_MAX,
  headlineAgentic,
  headlineFeeds,
  headlineTopicKeywords,
} from '../src/data/headline-feeds.mjs';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'src/content/headlines.json');
const CACHE = path.join(ROOT, '.cache/headlines.json');
const CHECK = process.argv.includes('--check');
const UA = 'Mozilla/5.0 (compatible; AgenticFinanceHeadlines/1.0; +https://agentic-finance.live/live/headlines/)';
const TIMEOUT_MS = 15000;

// ---------- small, dependency-free RSS/Atom reading ----------

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', ndash: '–', mdash: '—', middot: '·', trade: '™', reg: '®', copy: '©', euro: '€', pound: '£' };

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => safeChar(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => safeChar(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
}
function safeChar(code) {
  try {
    return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : '';
  } catch {
    return '';
  }
}
const cdata = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');

/** Plain text from feed HTML: tags, scripts and styles removed, entities decoded, whitespace collapsed. */
function plainText(s) {
  let t = cdata(s);
  t = decodeEntities(t); // some feeds escape their HTML once
  t = t.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ');
  t = decodeEntities(t);
  // House style: no em or en dashes.
  t = t.replace(/\s+—\s+/g, ', ').replace(/—/g, ', ').replace(/–/g, '-');
  return t.replace(/\s+/g, ' ').trim();
}

function tag(block, names) {
  for (const n of names) {
    const m = block.match(new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`, 'i'));
    if (m && m[1].trim()) return m[1];
  }
  return '';
}
function atomLink(block) {
  const links = [...block.matchAll(/<link\b([^>]*?)\/?>/gi)].map((m) => m[1]);
  const pick = links.find((a) => /rel=["']alternate["']/i.test(a)) ?? links.find((a) => !/rel=/i.test(a)) ?? links[0];
  return pick?.match(/href=["']([^"']+)["']/i)?.[1] ?? '';
}

function truncate(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max - 30)).replace(/[\s,;:.]+$/, '')}…`;
}

/** Publishers' own trailers ("Read the full story on…", "The post … appeared first on …"). */
function stripBoilerplate(s) {
  return s
    .split(/\s*(?:Read the full story on|The post .{0,200}? appeared first on|Continue reading|Read more\b|\[…\]|\[\.\.\.\])/i)[0]
    .trim();
}

function cleanLink(href) {
  try {
    const u = new URL(decodeEntities(cdata(href)).trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    for (const k of [...u.searchParams.keys()]) if (/^utm_|^ref$|^mc_/.test(k)) u.searchParams.delete(k);
    u.hash = '';
    return u.toString();
  } catch {
    return '';
  }
}

function parseFeed(xml, feed) {
  const isAtom = /<feed[\s>]/i.test(xml) && !/<rss[\s>]/i.test(xml);
  const blocks = [...xml.matchAll(isAtom ? /<entry[\s>][\s\S]*?<\/entry>/gi : /<item[\s>][\s\S]*?<\/item>/gi)].map((m) => m[0]);
  const now = Date.now();
  return blocks
    .map((b) => {
      const title = plainText(tag(b, ['title']));
      const link = cleanLink(isAtom ? atomLink(b) || tag(b, ['id']) : tag(b, ['link']) || tag(b, ['guid']));
      const when = Date.parse(plainText(tag(b, isAtom ? ['published', 'updated'] : ['pubDate', 'dc:date', 'published', 'updated'])));
      const excerpt = truncate(stripBoilerplate(plainText(tag(b, isAtom ? ['summary', 'content'] : ['description', 'summary']))), HEADLINE_EXCERPT_MAX);
      if (!title || !link || Number.isNaN(when) || when > now + 60 * 60 * 1000) return null;
      return { title, link, date: new Date(when).toISOString(), excerpt, source: feed.id };
    })
    .filter(Boolean);
}

// ---------- topics ----------

const words = (list) => new RegExp(`(^|[^a-z0-9])(${list.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=$|[^a-z0-9])`, 'i');
const RULES = Object.entries(headlineTopicKeywords).map(([topic, list]) => ({ topic, re: words(list) }));
const AGENTIC = { strong: words(headlineAgentic.strong), weak: words(headlineAgentic.weak), finance: words(headlineAgentic.finance) };

function topicsFor(item, feed) {
  const text = `${item.title} ${item.excerpt}`;
  const set = new Set(feed.topics);
  for (const r of RULES) if (r.re.test(text)) set.add(r.topic);
  if (AGENTIC.strong.test(text) || (AGENTIC.weak.test(text) && AGENTIC.finance.test(text))) set.add('agentic');
  return ['agentic', 'crypto', 'ai'].filter((t) => set.has(t));
}

// ---------- fetch, merge, write ----------

async function fetchFeed(feed) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(feed.url, { headers: { 'user-agent': UA, accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.5' }, signal: ctrl.signal, redirect: 'follow' });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    const xml = await res.text();
    if (!/<(rss|feed|rdf:RDF)[\s>]/i.test(xml)) return { ok: false, error: 'not an RSS or Atom feed' };
    const items = parseFeed(xml, feed);
    if (!items.length) return { ok: false, error: 'no usable items' };
    return { ok: true, items };
  } catch (e) {
    return { ok: false, error: e.name === 'AbortError' ? 'timed out' : String(e.message || e) };
  } finally {
    clearTimeout(timer);
  }
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

const normTitle = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const normLink = (l) => l.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '').toLowerCase();

async function main() {
  const feeds = CHECK ? headlineFeeds : headlineFeeds.filter((f) => f.enabled !== false);
  const results = await Promise.all(feeds.map(async (f) => ({ feed: f, ...(await fetchFeed(f)) })));

  if (CHECK) {
    for (const r of results) {
      const newest = r.ok ? r.items.map((i) => i.date).sort().at(-1) : '';
      console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.feed.name.padEnd(18)} ${r.ok ? `${r.items.length} items, newest ${newest}` : r.error}${r.feed.enabled === false ? '  (disabled)' : ''}`);
    }
    return;
  }

  // The newer of the CI cache and the committed snapshot holds each feed's last good items.
  const candidates = [readJson(CACHE), readJson(OUT)].filter(Boolean);
  const prev = candidates.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))[0] ?? { items: [], sources: [] };
  const now = new Date().toISOString();

  const sources = [];
  let all = [];
  for (const r of results) {
    const previous = (prev.items ?? []).filter((i) => i.source === r.feed.id);
    const lastOk = r.ok ? now : (prev.sources ?? []).find((s) => s.id === r.feed.id)?.lastOk ?? null;
    sources.push({ id: r.feed.id, name: r.feed.name, site: r.feed.site, ok: r.ok, lastOk, ...(r.ok ? {} : { error: r.error }) });
    all = all.concat((r.ok ? r.items : previous).map((i) => ({ ...i, topics: topicsFor(i, r.feed) })));
  }

  // Newest first, without duplicates (same link or same headline).
  const seen = new Set();
  const pool = all
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((i) => {
      const keys = [`l:${normLink(i.link)}`, `t:${normTitle(i.title)}`];
      if (keys.some((k) => seen.has(k))) return false;
      keys.forEach((k) => seen.add(k));
      return true;
    });

  // Agentic finance and AI stories are kept first, then the newest of the rest, with no outlet
  // taking more than HEADLINES_PER_SOURCE of the general slots.
  const picked = new Set();
  for (const [topic, n] of Object.entries(HEADLINES_RESERVED)) pool.filter((i) => i.topics.includes(topic)).slice(0, n).forEach((i) => picked.add(i));
  const perSource = {};
  for (const i of pool) {
    if (picked.size >= HEADLINES_MAX) break;
    if (picked.has(i)) continue;
    if ((perSource[i.source] = (perSource[i.source] ?? 0) + 1) > HEADLINES_PER_SOURCE) continue;
    picked.add(i);
  }
  const items = pool.filter((i) => picked.has(i)).slice(0, HEADLINES_MAX);

  if (!items.length && prev.items?.length) {
    console.warn('fetch-headlines: no feed answered and nothing new; keeping the previous headlines.');
    return;
  }
  const out = { updatedAt: now, sources, items };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, `${JSON.stringify(out, null, 1)}\n`);
  fs.mkdirSync(path.dirname(CACHE), { recursive: true });
  fs.writeFileSync(CACHE, JSON.stringify(out));
  const failed = sources.filter((s) => !s.ok);
  console.log(`fetch-headlines: ${items.length} headlines from ${sources.length - failed.length} of ${sources.length} feeds${failed.length ? `; kept the last good items for ${failed.map((s) => `${s.name} (${s.error})`).join(', ')}` : ''}.`);
}

main().catch((e) => {
  // Never break the build: the page falls back to the last snapshot.
  console.warn(`fetch-headlines: skipped (${e.message || e}).`);
});
