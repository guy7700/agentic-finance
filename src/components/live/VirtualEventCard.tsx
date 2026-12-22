import { liveChannels, liveDate, type LiveItem } from '@/data/live';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { DateTbc } from './LiveDate';

export type VirtualKind = 'space' | 'webinar';

const KIND = {
  space: { label: 'X Space', icon: 'x' as const, where: 'on X' },
  webinar: { label: 'Webinar', icon: 'play' as const, where: 'online' },
};

/**
 * An upcoming virtual event as a social post (Tal, 29 Nov 2026: X Spaces and webinars are one
 * "Virtual Events" page, in a more social style): who posts it, the platform, the session, and a
 * follow link for the reminder.
 */
export function VirtualEventCard({ item, kind }: { item: LiveItem; kind: VirtualKind }) {
  const k = KIND[kind];
  const d = liveDate(item);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-ink-card p-5 transition-colors hover:border-gold/50 sm:p-6">
      <header className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ink-deep">
          <Img src="/brand/agentic-finance-logo-gold.svg" alt="" width={324} height={174} className="h-auto w-7" />
        </span>
        <span className="min-w-0">
          <span className="block font-semibold leading-tight">Agentic Finance</span>
          <span className="block text-sm text-muted">Live · {k.label}</span>
        </span>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 bg-gold/[0.06] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
          <Icon name={k.icon} size={12} />
          {k.label}
        </span>
      </header>
      <div className="flex-1">
        <h3 className="mt-5 text-xl font-semibold leading-snug">{item.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{item.summary}</p>
      </div>
      <footer className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-paper/85">
        <span className="inline-flex items-center gap-2">
          <Icon name="calendar" size={14} className="text-gold" />
          <time dateTime={d.iso}>{d.long}</time>
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon name="mic" size={14} className="text-gold" />
          {[item.length ?? d.time, k.where].filter(Boolean).join(' · ')}
        </span>
        {d.tbc ? <DateTbc /> : null}
        <a
          href={item.href ?? liveChannels.x}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex min-h-10 items-center gap-1.5 font-semibold text-gold hover:text-gold-bright"
        >
          {item.href ? 'Open' : 'Follow for the reminder'}
          <Icon name="arrow-up-right" size={14} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </footer>
    </article>
  );
}
