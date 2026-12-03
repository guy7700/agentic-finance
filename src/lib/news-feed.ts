import { site } from '@/config/site';
import { tagLabel } from '@/data/news-taxonomy';
import { postCategory, postImage, postPublishedIso, type DailyPost } from './daily';
import { absoluteUrl } from './paths';

/**
 * RSS 2.0 feeds of the news desk (Tomer's index brief, 2 Dec 2026): all news at
 * /live/news/feed.xml and one per category at /live/news/category/<slug>/feed.xml. The site is a
 * static export on GitHub Pages, which serves a folder only as index.html, so the feeds are .xml
 * files rather than the brief's /feed/ folder. Written at build time like the sitemaps.
 */
export const NEWS_FEED_PATH = '/live/news/feed.xml';
export const categoryFeedPath = (slug: string) => `/live/news/category/${slug}/feed.xml`;

/** How many of the newest stories a feed carries. */
const FEED_SIZE = 30;

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function item(p: DailyPost): string {
  const url = absoluteUrl(`/live/news/${p.slug}`);
  const img = postImage(p);
  const imgUrl = img.remote ? img.src : absoluteUrl(img.src);
  const description = `${p.dek ?? p.summary} Why it matters: ${p.whyItMatters} Source: ${p.sourceName}.`;
  return `    <item>
      <title>${xml(p.title)}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <pubDate>${new Date(postPublishedIso(p)).toUTCString()}</pubDate>
      <description>${xml(description)}</description>
      <category>${xml(postCategory(p).label)}</category>
${p.tags.map((t) => `      <category>${xml(tagLabel(t))}</category>`).join('\n')}
      <source url="${xml(p.sourceUrl)}">${xml(p.sourceName)}</source>
      <enclosure url="${xml(imgUrl)}" length="0" type="${/\.png(\?|$)/i.test(imgUrl) ? 'image/png' : /\.webp(\?|$)/i.test(imgUrl) ? 'image/webp' : 'image/jpeg'}" />
    </item>`;
}

/** The feed as an XML response. */
export function rssResponse({ title, description, path, feedPath, posts }: { title: string; description: string; path: string; feedPath: string; posts: DailyPost[] }) {
  const list = posts.slice(0, FEED_SIZE);
  const updated = list[0] ? new Date(postPublishedIso(list[0])).toUTCString() : new Date().toUTCString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(title)}</title>
    <link>${xml(absoluteUrl(path))}</link>
    <atom:link href="${xml(absoluteUrl(feedPath))}" rel="self" type="application/rss+xml" />
    <description>${xml(description)}</description>
    <language>en-gb</language>
    <copyright>${xml(site.name)}</copyright>
    <lastBuildDate>${updated}</lastBuildDate>
    <image>
      <url>${xml(absoluteUrl('/brand/agentic-finance-logo-square.png'))}</url>
      <title>${xml(title)}</title>
      <link>${xml(absoluteUrl(path))}</link>
    </image>
${list.map(item).join('\n')}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
