import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsIndex, newsPageHref, todayLine } from '@/components/news/NewsIndex';
import { NEWS_INDEX_INTRO } from '@/data/news-taxonomy';
import { BLOG_PAGE_SIZE, blogPageCount, getPosts } from '@/lib/daily';
import { NEWS_FEED_PATH } from '@/lib/news-feed';
import { pageMetadata } from '@/lib/seo';

// Page 1 is /live/news/. Every later page is generated at build time, with its own canonical (SEO brief).
export const dynamicParams = false;

export function generateStaticParams() {
  const pages = Array.from({ length: blogPageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
  // A static export needs at least one path; "2" renders a 404 until the news has a second page.
  return pages.length ? pages : [{ page: '2' }];
}

export async function generateMetadata({ params }: PageProps<'/live/news/page/[page]'>): Promise<Metadata> {
  const { page } = await params;
  return pageMetadata({
    title: `Agentic Finance News, Page ${page}: AI Agents in Finance`,
    exactTitle: true,
    description: `Page ${page} of Agentic Finance News: AI agents in payments, banking, regulation and markets, each story with a summary, why it matters and the source.`,
    path: newsPageHref(Number(page)),
    largeImages: true,
    feeds: [{ title: 'Agentic Finance News', path: NEWS_FEED_PATH }],
    // The placeholder page a static export needs before the news has a second page stays out of search.
    noindex: Number(page) > blogPageCount(),
  });
}

export default async function NewsPagedPage({ params }: PageProps<'/live/news/page/[page]'>) {
  const { page } = await params;
  const n = Number(page);
  const pages = blogPageCount();
  if (!Number.isInteger(n) || n < 2 || n > pages) notFound();
  const description = `Page ${n} of Agentic Finance News.`;
  return (
    <NewsIndex
      path={newsPageHref(n)}
      crumbs={[{ label: 'Live', href: '/live' }, { label: 'News', href: '/live/news' }, { label: `Page ${n}` }]}
      eyebrow={`${todayLine()} · Page ${n}`}
      title="Agentic Finance News"
      intro={NEWS_INDEX_INTRO}
      description={description}
      posts={getPosts().slice((n - 1) * BLOG_PAGE_SIZE, n * BLOG_PAGE_SIZE)}
      currentTopic="all"
      pager={{ page: n, pages }}
    />
  );
}
