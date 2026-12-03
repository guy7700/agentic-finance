import { getPosts } from '@/lib/daily';
import { NEWS_FEED_PATH, rssResponse } from '@/lib/news-feed';
import { NEWS_INDEX_DESCRIPTION } from '@/data/news-taxonomy';

/** The news desk's RSS feed, newest first (Tomer's index brief). Written at build time. */
export const dynamic = 'force-static';

export function GET() {
  return rssResponse({
    title: 'Agentic Finance News',
    description: NEWS_INDEX_DESCRIPTION,
    path: '/live/news',
    feedPath: NEWS_FEED_PATH,
    posts: getPosts(),
  });
}
