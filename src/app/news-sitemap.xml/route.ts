import { site } from '@/config/site';
import { getPosts, postPublishedIso, postTime } from '@/lib/daily';
import { absoluteUrl } from '@/lib/paths';

/**
 * Google News sitemap (Tomer's SEO brief): the articles of the last 2 days. Written at build time,
 * so every publish (each new post triggers a deploy) and the daily 04:00 UTC build refresh it.
 */
export const dynamic = 'force-static';

const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
  // A post's date is midnight UTC of its day, so "the last 2 days" counts back from the start of today.
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const recent = getPosts().filter((p) => today.getTime() - postTime(p) < TWO_DAYS_MS);
  const urls = recent
    .map(
      (p) => `  <url>
    <loc>${xml(absoluteUrl(`/live/news/${p.slug}`))}</loc>
    <news:news>
      <news:publication>
        <news:name>${xml(site.name)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${postPublishedIso(p)}</news:publication_date>
      <news:title>${xml(p.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
