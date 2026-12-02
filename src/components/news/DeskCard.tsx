import Link from 'next/link';
import { PostPhoto } from '../blog/PostPhoto';
import { formatPostDateShort, postCategory, postImage, readMinutes, type DailyPost } from '@/lib/daily';

/**
 * A card in "More from the news desk" (Tomer's template): picture, category, headline (h3), then
 * date, source and reading time. The picture's alt text is the article's headline (SEO brief).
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
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <p className="eyebrow mt-4 !text-[10px]">{postCategory(post).label}</p>
      <h3 className="mt-2 text-[17px] font-medium leading-snug">
        <Link href={`/live/news/${post.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-gold">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-[13px] text-muted">
        <time dateTime={post.date}>{formatPostDateShort(post)}</time> · {post.sourceName} · {readMinutes(post)} min read
      </p>
    </article>
  );
}
