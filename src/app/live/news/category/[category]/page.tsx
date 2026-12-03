import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsIndex } from '@/components/news/NewsIndex';
import { CATEGORIES, getCategory } from '@/data/news-taxonomy';
import { postsInCategory } from '@/lib/daily';
import { categoryFeedPath, NEWS_FEED_PATH } from '@/lib/news-feed';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

/** One page per category that has articles (Tomer's SEO brief: /live/news/category/<slug>/). */
export function generateStaticParams() {
  const cats = CATEGORIES.filter((c) => postsInCategory(c.slug).length).map((c) => ({ category: c.slug }));
  // A static export needs at least one path; an empty category renders a 404.
  return cats.length ? cats : [{ category: CATEGORIES[0].slug }];
}

export async function generateMetadata({ params }: PageProps<'/live/news/category/[category]'>): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return pageMetadata({
    // Index brief: "[Category] News: AI Agents | Agentic Finance".
    title: `${c.label} News: AI Agents | Agentic Finance`,
    exactTitle: true,
    description: c.metaDescription,
    path: `/live/news/category/${c.slug}`,
    largeImages: true,
    feeds: [
      { title: `${c.label} News | Agentic Finance`, path: categoryFeedPath(c.slug) },
      { title: 'Agentic Finance News', path: NEWS_FEED_PATH },
    ],
  });
}

/** The news index's layout, filtered to one category, without the per-category sections. */
export default async function NewsCategoryPage({ params }: PageProps<'/live/news/category/[category]'>) {
  const { category } = await params;
  const c = getCategory(category);
  const posts = c ? postsInCategory(c.slug) : [];
  if (!c || !posts.length) notFound();
  return (
    <NewsIndex
      path={`/live/news/category/${c.slug}`}
      crumbs={[{ label: 'Live', href: '/live' }, { label: 'News', href: '/live/news' }, { label: c.label }]}
      eyebrow={`News category · ${posts.length} ${posts.length === 1 ? 'story' : 'stories'}`}
      title={`${c.label} News`}
      intro={c.description}
      description={c.metaDescription}
      posts={posts}
      currentTopic={c.slug}
    />
  );
}
