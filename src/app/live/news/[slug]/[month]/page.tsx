import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsIndex } from '@/components/news/NewsIndex';
import { archiveMonths, postsInMonth } from '@/lib/daily';
import { NEWS_FEED_PATH } from '@/lib/news-feed';
import { pageMetadata } from '@/lib/seo';

/**
 * The monthly archive (Tomer's index brief): /live/news/<year>/<month>/, e.g. /live/news/2026/12/.
 * Next.js allows one dynamic name per level, and /live/news/[slug]/ is the article, so the year
 * arrives as `slug` here. Article slugs can never be all digits (lib/daily checks), so the two
 * never meet.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  const months = archiveMonths().map((m) => ({ slug: m.year, month: m.month }));
  // A static export needs at least one path; a month without stories renders a 404.
  return months.length ? months : [{ slug: '2026', month: '12' }];
}

const find = (year: string, month: string) => archiveMonths().find((m) => m.year === year && m.month === month);

export async function generateMetadata({ params }: PageProps<'/live/news/[slug]/[month]'>): Promise<Metadata> {
  const { slug: year, month } = await params;
  const m = find(year, month);
  if (!m) return {};
  return pageMetadata({
    title: `Agentic Finance News Archive: ${m.label}`,
    exactTitle: true,
    description: `Agentic Finance News from ${m.label}: AI agents in payments, banking, regulation and markets, with a summary, why it matters and the source.`,
    path: m.href,
    largeImages: true,
    feeds: [{ title: 'Agentic Finance News', path: NEWS_FEED_PATH }],
  });
}

export default async function NewsMonthPage({ params }: PageProps<'/live/news/[slug]/[month]'>) {
  const { slug: year, month } = await params;
  const m = find(year, month);
  if (!m) notFound();
  const posts = postsInMonth(year, month);
  return (
    <NewsIndex
      path={m.href}
      crumbs={[{ label: 'Live', href: '/live' }, { label: 'News', href: '/live/news' }, { label: m.label }]}
      eyebrow={`News archive · ${posts.length} ${posts.length === 1 ? 'story' : 'stories'}`}
      title={`Agentic Finance News: ${m.label}`}
      intro={`Every story from ${m.label} on AI agents in payments, banking, regulation and markets, newest first.`}
      description={`Agentic Finance News stories from ${m.label}.`}
      posts={posts}
    />
  );
}
