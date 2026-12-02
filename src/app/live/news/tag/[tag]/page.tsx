import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryNav, PostGrid } from '@/components/news/PostGrid';
import { PageHero } from '@/components/ui/PageHero';
import { TAG_INDEX_MIN, tagLabel } from '@/data/news-taxonomy';
import { postsWithTag, tagCounts } from '@/lib/daily';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

/** One page per tag in use (Tomer's SEO brief: /live/news/tag/<slug>/). */
export function generateStaticParams() {
  const tags = [...tagCounts().keys()].map((tag) => ({ tag }));
  // A static export needs at least one path; an unused tag renders a 404.
  return tags.length ? tags : [{ tag: 'agentic-payments' }];
}

export async function generateMetadata({ params }: PageProps<'/live/news/tag/[tag]'>): Promise<Metadata> {
  const { tag } = await params;
  const posts = postsWithTag(tag);
  if (!posts.length) return {};
  const label = tagLabel(tag);
  return pageMetadata({
    title: `${label}: AI agents in finance news`,
    description: `News on ${label} and AI agents in finance: our summary of each story, why it matters, and a link to the source.`,
    path: `/live/news/tag/${tag}`,
    // Tag pages with fewer than 3 articles stay out of search, links still followed.
    noindex: posts.length < TAG_INDEX_MIN,
  });
}

export default async function NewsTagPage({ params }: PageProps<'/live/news/tag/[tag]'>) {
  const { tag } = await params;
  const posts = postsWithTag(tag);
  if (!posts.length) notFound();
  const label = tagLabel(tag);
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'News', href: '/live/news' }, { label }]}
        eyebrow="News · Tag"
        title={label}
        lede={`${posts.length} ${posts.length === 1 ? 'article' : 'articles'} tagged ${label}.`}
        footer={<CategoryNav />}
      />
      <PostGrid posts={posts} />
    </>
  );
}
