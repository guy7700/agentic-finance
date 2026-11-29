'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Headline, HeadlineTopic } from '@/lib/headlines';
import { cn } from '@/lib/cn';
import { Icon } from '../ui/Icon';

type Props = {
  items: Headline[];
  sources: Record<string, { name: string; site: string }>;
  topics: { id: HeadlineTopic; label: string }[];
  updatedAt: string;
};

const TZ = 'UTC';
const absolute = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ }).format(new Date(iso)) + ' UTC';

function relative(iso: string, now: number) {
  const s = Math.max(0, Math.round((now - Date.parse(iso)) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? 'yesterday' : `${d}d ago`;
}

/** The clock for relative dates, set after the page loads so the static HTML and the first render match. */
function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = window.setInterval(tick, 60_000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

/** The headlines list with topic tabs (All, Agentic finance, Crypto, AI). */
export function HeadlinesBrowser({ items, sources, topics, updatedAt }: Props) {
  const [topic, setTopic] = useState<HeadlineTopic | 'all'>('all');
  const now = useNow();
  const shown = useMemo(() => (topic === 'all' ? items : items.filter((i) => i.topics.includes(topic))), [items, topic]);
  const tabs: { id: HeadlineTopic | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: items.length },
    ...topics.map((t) => ({ ...t, count: items.filter((i) => i.topics.includes(t.id)).length })),
  ];
  const label = (id: HeadlineTopic) => topics.find((t) => t.id === id)?.label ?? id;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={topic === t.id}
              onClick={() => setTopic(t.id)}
              className={cn(
                'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                topic === t.id ? 'border-gold bg-gold/10 text-gold-bright' : 'border-line-strong text-paper/85 hover:border-gold hover:text-gold',
              )}
            >
              {t.label}
              <span className="font-mono text-[11px] text-muted">{t.count}</span>
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">
          Last updated{' '}
          <time dateTime={updatedAt} title={absolute(updatedAt)} className="text-paper/85">
            {now ? relative(updatedAt, now) : absolute(updatedAt)}
          </time>
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} headlines
      </p>
      {shown.length ? (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {shown.map((h) => {
            const src = sources[h.source];
            return (
              <li key={h.link}>
                <article className="grid gap-2 py-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    <span className="text-gold">{src?.name ?? h.source}</span>
                    <span aria-hidden> · </span>
                    <time dateTime={h.date} title={absolute(h.date)}>
                      {now ? relative(h.date, now) : absolute(h.date)}
                    </time>
                  </p>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug">
                      <a href={h.link} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                        {h.title}
                        <Icon name="arrow-up-right" size={14} className="ml-1.5 inline-block align-[-1px] text-gold" />
                        <span className="sr-only"> (opens {src?.name ?? 'the source'} in a new tab)</span>
                      </a>
                    </h3>
                    {h.excerpt ? <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{h.excerpt}</p> : null}
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {h.topics.map((t) => (
                        <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-[11.5px] text-paper/70">
                          {label(t)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-8 rounded-2xl border border-line bg-ink-card p-6 text-muted">No headlines on this topic in the latest update.</p>
      )}
    </div>
  );
}
