import Link from 'next/link';
import { externalLinks } from '@/config/site';
import { cn } from '@/lib/cn';
import { Img } from '../ui/Img';

// The header marks: gold only where each brand uses it (the Agentic Finance head, the More & More M);
// width to height comes from each file's viewBox.
const AGENTIC_GOLD = { src: '/brand/agentic-finance-logo-gold.svg', width: 323.938, height: 174.34 };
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
      <BrandImg file={AGENTIC_GOLD} className={compact ? 'h-9' : 'h-11'} />
    </Link>
  );
}

// More & More, the producer, sits first and smaller; Agentic Finance, the event, is the larger mark.
const producerSize = 'h-3 min-[360px]:h-3.5 sm:h-4 xl:h-3.5 2xl:h-[18px]';
const eventSize = 'h-8 min-[360px]:h-9 sm:h-10 xl:h-9 2xl:h-11';
const linkClass = 'shrink-0 rounded-sm transition-opacity hover:opacity-80';

/** Header lockup: More & More (smaller) on the left, then Agentic Finance (larger), in one gold. The
 * Agentic Finance file has the robot's head on top, so centring the file leaves its wordmark low: it is
 * lifted until "AGENTIC" is level with More & More and the menu (Tal, 22 Dec 2026). */
export function BrandLockup({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex shrink-0 items-center gap-2 min-[360px]:gap-3 sm:gap-4">
      <a href={externalLinks.moreAndMore} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <BrandImg file={MORE_AND_MORE_GOLD} className={producerSize} />
        <span className="sr-only">More &amp; More (opens in a new tab)</span>
      </a>
      <span aria-hidden className="h-6 w-px shrink-0 bg-gold/30 sm:h-7" />
      <Link href="/" onClick={onNavigate} aria-label="Agentic Finance, home" className={cn(linkClass, '-translate-y-[13.9%]')}>
        <BrandImg file={AGENTIC_GOLD} className={eventSize} />
      </Link>
    </div>
  );
}
