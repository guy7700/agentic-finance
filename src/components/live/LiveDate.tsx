import type { ReactNode } from 'react';
import { DATE_TBC, liveUntil, type LiveItem } from '@/data/live';
import { cn } from '@/lib/cn';
import { FreshOnly } from '../home/FreshOnly';

/** "Date to be confirmed", on a planned session wherever its date is shown. */
export function DateTbc({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center whitespace-nowrap rounded-full border border-gold/40 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-gold', className)}>
      {DATE_TBC}
    </span>
  );
}

/**
 * Shows an upcoming session until it has run (see `liveUntil`), on the visitor's clock. The page
 * is static, so this covers the hours between a session and the next daily rebuild.
 */
export function UntilOver({ item, children }: { item: LiveItem; children: ReactNode }) {
  const until = liveUntil(item);
  return (
    <FreshOnly publishedAt={new Date(Date.parse(until) - 1).toISOString()} maxAgeMs={1}>
      {children}
    </FreshOnly>
  );
}
