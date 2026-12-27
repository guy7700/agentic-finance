import type { ReactNode } from 'react';
import Link from 'next/link';
import { postImage, type DailyPost } from '@/lib/daily';
import { PostPhoto } from '../blog/PostPhoto';
import { SourceLine } from './SourceLine';

/** A story in a narrow list: a small picture, the headline and its source. `lead` goes before the picture, `meta` above the headline. */
export function StoryRow({ post, lead, meta }: { post: DailyPost; lead?: ReactNode; meta?: ReactNode }) {
  return (
    <div className="group relative flex items-start gap-3.5">
      {lead}
      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-line bg-ink">
        <PostPhoto img={postImage(post)} sizes="64px" className="object-cover" />
      </div>
      <div className="min-w-0">
        {meta}
        <Link href={`/live/news/${post.slug}`} className="block text-[15px] leading-snug text-paper/90 transition-colors after:absolute after:inset-0 group-hover:text-gold">
          {post.title}
        </Link>
        <SourceLine post={post} className="mt-1 !text-[12px]" />
      </div>
    </div>
  );
}
