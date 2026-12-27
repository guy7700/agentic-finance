import type { DailyPost } from '@/lib/daily';
import { cn } from '@/lib/cn';
import { Icon } from '../ui/Icon';

/**
 * "Source: Help Net Security ↗", linked to the original article (Tal, 22 Dec 2026): on every news
 * card and at the top of every article, so no story reads as if our news desk reported it. It sits
 * above a card's stretched link, so it opens the original while the rest of the card opens ours.
 */
export function SourceLine({ post, className }: { post: DailyPost; className?: string }) {
  const cut = post.sourceName.lastIndexOf(' ') + 1;
  const [before, last] = [post.sourceName.slice(0, cut), post.sourceName.slice(cut)];
  return (
    <p className={cn('text-[13px] text-paper/85', className)}>
      Source:{' '}
      <a
        href={post.sourceUrl}
        target="_blank"
        rel="noopener"
        className="relative z-[2] font-semibold text-gold-bright underline decoration-gold/40 underline-offset-[3px] transition-colors hover:text-paper"
      >
        {before}
        {/* The arrow stays on the line of the name's last word. */}
        <span className="whitespace-nowrap">
          {last}
          <Icon name="arrow-up-right" size={13} className="ml-0.5 inline-block align-[-1px]" />
        </span>
        <span className="sr-only"> (original article, opens in a new tab)</span>
      </a>
    </p>
  );
}
