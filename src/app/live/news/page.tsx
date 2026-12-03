import type { Metadata } from 'next';
import { NewsIndex, todayLine } from '@/components/news/NewsIndex';
import { NEWS_INDEX_DESCRIPTION, NEWS_INDEX_INTRO, NEWS_INDEX_TITLE } from '@/data/news-taxonomy';
import { BLOG_PAGE_SIZE, blogPageCount, getPosts } from '@/lib/daily';
import { NEWS_FEED_PATH } from '@/lib/news-feed';
import { pageMetadata } from '@/lib/seo';

/** The news index (Tomer's index redesign and SEO brief, 2 Dec 2026). The RSS feed is back at Tomer's request (Guy, 2 Dec 2026). */
export const metadata: Metadata = pageMetadata({
  title: NEWS_INDEX_TITLE,
  exactTitle: true,
  description: NEWS_INDEX_DESCRIPTION,
  path: '/live/news',
  largeImages: true,
  feeds: [{ title: 'Agentic Finance News', path: NEWS_FEED_PATH }],
});

export default function NewsIndexPage() {
  return (
    <NewsIndex
      path="/live/news"
      crumbs={[{ label: 'Live', href: '/live' }, { label: 'News' }]}
      eyebrow={todayLine()}
      title="Agentic Finance News"
      intro={NEWS_INDEX_INTRO}
      description={NEWS_INDEX_DESCRIPTION}
      posts={getPosts().slice(0, BLOG_PAGE_SIZE)}
      currentTopic="all"
      categorySections
      pager={{ page: 1, pages: blogPageCount() }}
    />
  );
}
