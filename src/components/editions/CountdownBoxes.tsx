'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

const UNITS = [
  { label: 'Days', ms: 86_400_000, every: Infinity },
  { label: 'Hrs', ms: 3_600_000, every: 86_400_000 },
  { label: 'Min', ms: 60_000, every: 3_600_000 },
  { label: 'Sec', ms: 1000, every: 60_000 },
] as const;

/**
 * The boxed countdown of the Miami outline. The server renders dashes in boxes of the final
 * size, so the static HTML never shows a stale number and nothing moves when it starts.
 */
export function CountdownBoxes({ startsAt, className }: { startsAt: string; className?: string }) {
  const target = new Date(startsAt).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const left = now === null ? null : Math.max(0, target - now);

  return (
    <dl role="timer" aria-label="Time until the summit" className={cn('grid grid-cols-4 gap-2 sm:gap-2.5', className)}>
      {UNITS.map((u, i) => {
        const last = i === UNITS.length - 1;
        return (
          <div key={u.label} className={cn('flex flex-col-reverse gap-1.5 rounded-xl border bg-ink px-1 py-3.5 text-center', last ? 'border-gold' : 'border-line-strong')}>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-subtle">{u.label}</dt>
            <dd className={cn('display text-[clamp(1.6rem,1.2rem+1.4vw,2.35rem)] tabular-nums', last && 'text-gold')}>
              {left === null ? '--' : String(Math.floor((left % u.every) / u.ms)).padStart(2, '0')}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
