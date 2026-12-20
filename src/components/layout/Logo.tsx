import Link from 'next/link';
import { externalLinks } from '@/config/site';
import { cn } from '@/lib/cn';
import { Img } from '../ui/Img';

// The header marks: gold only where each brand uses it (the Agentic Finance head, the More & More M);
// width to height comes from each file's viewBox. The Agentic Finance lockup (Tal, 20 Dec 2026) is the
// original mark recomposed side by side: the head beside AGENTIC over a larger, tracked FINANCE, so
// the name stays legible at header size. The stacked file stays in /brand for other uses.
const AGENTIC_GOLD = { src: '/brand/agentic-finance-lockup.svg', width: 471.348, height: 96.741 };
const MORE_AND_MORE_GOLD = { src: '/brand/more-and-more-logo-gold-m.svg', width: 273.22, height: 61.88 };

function BrandImg({ file, className }: { file: { src: string; width: number; height: number }; className?: string }) {
  return <Img src={file.src} alt="" width={Math.round(file.width)} height={Math.round(file.height)} className={cn('block w-auto shrink-0', className)} />;
}

export function Logo({ compact, className, onNavigate }: { compact?: boolean; className?: string; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={cn('inline-flex shrink-0 items-center rounded-sm transition-opacity hover:opacity-85', className)}
      aria-label="Agentic Finance, home"
    >
      <BrandImg file={AGENTIC_GOLD} className={compact ? 'h-7' : 'h-9'} />
    </Link>
  );
}

// More & More, the producer, sits first and smaller; Agentic Finance, the event, is the larger mark.
const producerSize = 'h-3 min-[360px]:h-3.5 sm:h-4 xl:h-3.5 2xl:h-[18px]';
const eventSize = 'h-6 min-[360px]:h-7 sm:h-8 2xl:h-9';
const linkClass = 'shrink-0 rounded-sm transition-opacity hover:opacity-80';

/** Header lockup: More & More (smaller) on the left, then Agentic Finance (larger), in one gold. */
export function BrandLockup({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex shrink-0 items-center gap-2 min-[360px]:gap-3 sm:gap-4">
      <a href={externalLinks.moreAndMore} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <BrandImg file={MORE_AND_MORE_GOLD} className={producerSize} />
        <span className="sr-only">More &amp; More (opens in a new tab)</span>
      </a>
      <span aria-hidden className="h-6 w-px shrink-0 bg-gold/30 sm:h-7" />
      <Link href="/" onClick={onNavigate} aria-label="Agentic Finance, home" className={linkClass}>
        <BrandImg file={AGENTIC_GOLD} className={eventSize} />
      </Link>
    </div>
  );
}
