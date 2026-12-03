import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsIndex } from '@/components/news/NewsIndex';
import { TAG_INDEX_MIN, tagLabel } from '@/data/news-taxonomy';
import { postsWithTag, tagCounts } from '@/lib/daily';
import { NEWS_FEED_PATH } from '@/lib/news-feed';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

/** One page per tag in use (Tomer's SEO brief: /live/news/tag/<slug>/). */
export function generateStaticParams() {
  const tags = [...tagCounts().keys()].map((tag) => ({ tag }));
  // A static export needs at least one path; an unused tag renders a 404.
  return tags.length ? tags : [{ tag: 'agentic-payments' }];
}

const SUFFIX = ' | Agentic Finance';

/** Index brief: "[Tag] and AI Agents: Latest News | Agentic Finance", shortened when a long tag would pass 60 characters. */
function tagTitle(label: string): string {
  for (const t of [`${label} and AI Agents: Latest News`, `${label} and AI Agents: News`, `${label}: AI Agents News`]) {
    if (t.length + SUFFIX.length <= 60) return `${t}${SUFFIX}`;
  }
  return `${label}: News${SUFFIX}`;
}

export async function generateMetadata({ params }: PageProps<'/live/news/tag/[tag]'>): Promise<Metadata> {
  const { tag } = await params;
  const posts = postsWithTag(tag);
  if (!posts.length) return {};
  const label = tagLabel(tag);
  return pageMetadata({
    title: tagTitle(label),
    exactTitle: true,
    description: `Latest Agentic Finance news on ${label} and AI agents in finance: each story with our summary, why it matters and a link to the original source.`,
    path: `/live/news/tag/${tag}`,
    largeImages: true,
    feeds: [{ title: 'Agentic Finance News', path: NEWS_FEED_PATH }],
    // Tag pages with fewer than 3 articles stay out of search, links still followed.
    noindex: posts.length < TAG_INDEX_MIN,
  });
}

/** The news index's layout, filtered to one tag, without the per-category sections. */
export default async function NewsTagPage({ params }: PageProps<'/live/news/tag/[tag]'>) {
  const { tag } = await params;
  const posts = postsWithTag(tag);
  if (!posts.length) notFound();
  const label = tagLabel(tag);
  return (
    <NewsIndex
      path={`/live/news/tag/${tag}`}
      crumbs={[{ label: 'Live', href: '/live' }, { label: 'News', href: '/live/news' }, { label }]}
      eyebrow={`News tag · ${posts.length} ${posts.length === 1 ? 'story' : 'stories'}`}
      title={label}
      intro={`Agentic Finance news on ${label} and AI agents in finance. Every story with a summary, why it matters and a link to the source.`}
      description={`Latest Agentic Finance news on ${label} and AI agents in finance.`}
      posts={posts}
    />
  );
}
