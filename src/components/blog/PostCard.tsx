import Link from 'next/link';
import { formatPostDate, postImage, type DailyPost } from '@/lib/daily';
import { cn } from '@/lib/cn';
import { Icon } from '../ui/Icon';
import { PostPhoto } from './PostPhoto';

export type PostCardVariant = 'default' | 'feature' | 'compact';

/**
 * The post's image: its own, else the publisher's (credited, unless the outlet is named beside it),
 * else one of our event photos chosen by its tags (postImage in lib/daily).
 */
function PostVisual({ post, sizes, credit }: { post: DailyPost; sizes: string; credit?: 'bottom-right' }) {
  return (
    <PostPhoto
      img={postImage(post)}
      sizes={sizes}
      credit={credit}
      className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
    />
  );
}

type PostCardProps = {
  post: DailyPost;
  headingLevel?: 'h2' | 'h3';
  className?: string;
  /** "feature" leads a listing with a large image; "compact" is a small row for tight spaces such as the home hero. */
  variant?: PostCardVariant;
};

/** A daily post in a list: an image (its own, or one of our event photos), date and source, our headline, the summary and a link to the source. */
export function PostCard({ post, headingLevel = 'h3', className, variant = 'default' }: PostCardProps) {
  const H = headingLevel;
  const meta = (
    <p className={cn('mono-label', variant === 'compact' && 'text-[10px]')}>
      <time dateTime={post.date}>{formatPostDate(post)}</time> · {post.sourceName}
    </p>
  );
  const title = (
    <Link href={`/live/news/${post.slug}`} className="transition-colors after:absolute after:inset-0 after:z-[1] after:rounded-2xl group-hover:text-gold">
      {post.title}
    </Link>
  );

  if (variant === 'compact') {
    return (
      <article
        className={cn(
          'edge-gold group relative flex items-center gap-4 rounded-2xl border border-line bg-ink-card p-3 pr-4 transition-colors duration-500 before:z-[2] hover:border-gold/60',
          className,
        )}
      >
        <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl border border-line sm:w-28">
          <PostVisual post={post} sizes="112px" />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 py-1">
          {meta}
          <H className="line-clamp-3 text-[15px] font-medium leading-snug">{title}</H>
        </div>
      </article>
    );
  }

  const feature = variant === 'feature';
  return (
    <article
      className={cn(
        'edge-gold group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-card transition-colors duration-500 before:z-[2] hover:border-gold/60',
        feature && 'md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]',
        className,
      )}
    >
      <div className={cn('relative aspect-[16/9] overflow-hidden border-b border-line', feature && 'md:aspect-auto md:min-h-[380px] md:border-b-0 md:border-r')}>
        <PostVisual
          post={post}
          credit="bottom-right"
          sizes={feature ? '(min-width: 768px) 55vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'}
        />
      </div>
      <div className={cn('flex flex-1 flex-col p-6 sm:p-7', feature && 'lg:p-10')}>
        {meta}
        <H className={cn('mt-3 font-medium leading-snug', feature ? 'text-2xl sm:text-3xl' : 'text-xl')}>{title}</H>
        <p className={cn('mt-3 text-[15px] font-light leading-relaxed text-muted', feature ? 'line-clamp-5 sm:text-base' : 'line-clamp-3')}>{post.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-5 gap-y-2 pt-5 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <span aria-hidden className="flex items-center gap-1.5 text-paper/85 transition-colors group-hover:text-gold">
            Read the post
            <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-1" />
          </span>
          <a
            href={post.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1.5 text-gold-bright transition-colors hover:text-paper"
          >
            {post.sourceName}
            <Icon name="arrow-up-right" size={14} />
            <span className="sr-only"> (source, opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
