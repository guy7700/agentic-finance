import Link from 'next/link';
import { liveDate } from '@/data/live';
import { cn } from '@/lib/cn';
import { DateTbc } from './LiveDate';

export type LiveSection = 'overview' | 'news' | 'headlines' | 'virtual' | 'newsletter';

/** The Live pages (Tal's site structure, 23 Nov 2026; X Spaces and webinars merged 29 Nov): one overview, then one page per type. */
export const liveSections: { id: LiveSection; label: string; href: string }[] = [
  { id: 'overview', label: 'All', href: '/live' },
  { id: 'news', label: 'News', href: '/live/news' },
  { id: 'headlines', label: 'Headlines', href: '/live/headlines' },
  { id: 'virtual', label: 'Virtual Events', href: '/live/virtual-events' },
  { id: 'newsletter', label: 'Newsletter', href: '/live/newsletter' },
];

export function LiveNav({ current, className }: { current: LiveSection; className?: string }) {
  return (
    <nav aria-label="Live" className={cn('flex flex-wrap gap-2', className)}>
      {liveSections.map((s) => {
        const on = s.id === current;
        return (
          <Link
            key={s.id}
            href={s.href}
            aria-current={on ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors',
              on ? 'border-gold bg-gold/10 text-gold-bright' : 'border-line-strong text-paper/85 hover:border-gold hover:text-gold',
            )}
          >
            {s.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** A Live programme entry: date block, title, time and summary. Planned dates say so. */
export function LiveEntry({ item }: { item: import('@/data/live').LiveItem }) {
  const d = liveDate(item);
  return (
    <article className="flex gap-5 rounded-2xl border border-line bg-ink-card p-6">
      <span className="flex w-16 shrink-0 flex-col items-center self-start rounded-xl border border-gold/40 py-2">
        <span className="font-mono text-[11px] uppercase text-gold">{d.month}</span>
        <span className="serif-figure text-3xl leading-none">{d.day}</span>
      </span>
      <div>
        <p className="mono-label">
          {[d.long, item.length ?? d.time].filter(Boolean).join(' · ')}
          {d.tbc ? <DateTbc className="ml-2" /> : null}
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">{item.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{item.summary}</p>
      </div>
    </article>
  );
}
