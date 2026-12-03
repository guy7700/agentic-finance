import { CATEGORIES, getCategory } from '@/data/news-taxonomy';
import { postsInCategory } from '@/lib/daily';
import { categoryFeedPath, rssResponse } from '@/lib/news-feed';

/** One RSS feed per category with articles (Tomer's index brief). Written at build time. */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  const cats = CATEGORIES.filter((c) => postsInCategory(c.slug).length).map((c) => ({ category: c.slug }));
  return cats.length ? cats : [{ category: CATEGORIES[0].slug }];
}

export async function GET(_req: Request, { params }: RouteContext<'/live/news/category/[category]/feed.xml'>) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return new Response('Not found', { status: 404 });
  return rssResponse({
    title: `${c.label} News | Agentic Finance`,
    description: c.metaDescription,
    path: `/live/news/category/${c.slug}`,
    feedPath: categoryFeedPath(c.slug),
    posts: postsInCategory(c.slug),
  });
}
