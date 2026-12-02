import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryNav, PostGrid } from '@/components/news/PostGrid';
import { PageHero } from '@/components/ui/PageHero';
import { CATEGORIES, getCategory } from '@/data/news-taxonomy';
import { postsInCategory } from '@/lib/daily';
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
    title: `${c.label}: AI agents in finance news`,
    description: `${c.description} Our summary of each story, why it matters, and a link to the source.`,
    path: `/live/news/category/${c.slug}`,
  });
}

export default async function NewsCategoryPage({ params }: PageProps<'/live/news/category/[category]'>) {
  const { category } = await params;
  const c = getCategory(category);
  const posts = c ? postsInCategory(c.slug) : [];
  if (!c || !posts.length) notFound();
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'News', href: '/live/news' }, { label: c.label }]}
        eyebrow="News · Category"
        title={c.label}
        lede={c.description}
        footer={<CategoryNav current={c.slug} />}
      />
      <PostGrid posts={posts} />
    </>
  );
}
