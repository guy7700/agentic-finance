import Link from 'next/link';
import { SourceLine } from './SourceLine';
import { PostPhoto } from '../blog/PostPhoto';
import { formatPostDateShort, postCategory, postImage, readMinutes, type DailyPost } from '@/lib/daily';

/**
 * A card in "More from the news desk" (Tomer's template): picture, category, headline (h3), its
 * source (linked to the original), then date and reading time. The picture's alt text is the article's headline, a publisher's picture
 * carries its credit, and the category links to its page (SEO briefs).
 */
export function DeskCard({ post }: { post: DailyPost }) {
  const img = postImage(post);
  const withHeadline = { ...img, alt: post.title, fallback: img.fallback ? { ...img.fallback, alt: post.title } : undefined };
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-ink">
        <PostPhoto
          img={withHeadline}
          describe
          credit="bottom-right"
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <Link
        href={`/live/news/category/${postCategory(post).slug}`}
        className="eyebrow relative z-[2] mt-4 self-start !text-[10px] transition-colors hover:text-paper"
      >
        {postCategory(post).label}
      </Link>
      <h3 className="mt-2 text-[17px] font-medium leading-snug">
        <Link href={`/live/news/${post.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-gold">
          {post.title}
        </Link>
      </h3>
      <SourceLine post={post} className="mt-2" />
      <p className="mt-1 text-[13px] text-muted">
        <time dateTime={post.date}>{formatPostDateShort(post)}</time> · {readMinutes(post)} min read
      </p>
    </article>
  );
}
