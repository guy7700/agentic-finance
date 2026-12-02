import Link from 'next/link';
import { CATEGORIES } from '@/data/news-taxonomy';
import { postsInCategory, type DailyPost } from '@/lib/daily';
import { cn } from '@/lib/cn';
import { PostCard } from '../blog/PostCard';
import { Container, Section } from '../ui/Layout';

/** The news categories that have articles, as links; the current one is marked. */
export function CategoryNav({ current }: { current?: string }) {
  const cats = CATEGORIES.filter((c) => postsInCategory(c.slug).length);
  return (
    <nav aria-label="News categories">
      <ul className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/live/news/category/${c.slug}`}
              aria-current={c.slug === current ? 'page' : undefined}
              className={cn(
                'inline-flex rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors',
                c.slug === current ? 'border-gold bg-gold text-ink' : 'border-line-strong text-paper/85 hover:border-gold hover:text-gold',
              )}
            >
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** A list of articles as cards, newest first (category and tag pages). */
export function PostGrid({ posts }: { posts: DailyPost[] }) {
  return (
    <Section className="!pt-14 sm:!pt-16">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
