'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { OddsPrediction } from '@/data/sportsfi';
import { loadOdds, type Odds } from '@/lib/live-odds';
import { Icon } from '../ui/Icon';

const frame = 'relative block h-[320px] overflow-hidden rounded-[14px] border border-line-strong transition-colors hover:border-gold';
const link = { target: '_blank', rel: 'noopener noreferrer nofollow' } as const;
const percent = (chance: number) => (chance > 0 && chance < 0.01 ? '<1%' : `${Math.round(chance * 100)}%`);
const day = (time: number) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

/** One prediction with its odds. The whole card opens it on the platform's own site. */
export function OddsCard({ item }: { item: OddsPrediction }) {
  const { source } = item;
  if (source.kind === 'polymarket' || source.kind === 'limitless') {
    const src =
      source.kind === 'polymarket'
        ? `https://embed.polymarket.com/market?market=${source.market}&theme=dark&buttons=false&border=false&fit=true`
        : `https://embed.limitless.exchange/e/v4/market/${source.slug}?theme=dark&layout=card&chart=false`;
    return (
      <div className={`${frame} bg-[#0e0f13]`}>
        <iframe src={src} title={`${item.platform}: ${item.question}`} loading="lazy" tabIndex={-1} className="block size-full border-0 [color-scheme:light] [clip-path:inset(1px_round_14px)]" />
        {/* Over the embed, so a tap anywhere opens the prediction and a swipe still moves the strip. */}
        <a href={item.href} {...link} className="absolute inset-0 rounded-[14px]" aria-label={`${item.question} See it on ${item.platform} (opens in a new tab)`} />
      </div>
    );
  }
  return <FeedCard item={item} source={source} />;
}

function FeedCard({ item, source }: { item: OddsPrediction; source: Parameters<typeof loadOdds>[0] }) {
  const card = useRef<HTMLAnchorElement>(null);
  const [odds, setOdds] = useState<Odds | 'failed'>();

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let live = true;
    const load = () =>
      loadOdds(source).then(
        (next) => live && setOdds(next),
        () => live && setOdds((before) => before ?? 'failed'),
      );
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        load();
        // Myriad's answer carries its whole price history, so it is read once per visit.
        if (source.kind !== 'myriad') timer = setInterval(() => document.visibilityState === 'visible' && load(), 60_000);
      },
      { rootMargin: '400px' },
    );
    if (card.current) seen.observe(card.current);
    return () => {
      live = false;
      seen.disconnect();
      clearInterval(timer);
    };
  }, [source]);

  const ready = odds && odds !== 'failed' ? odds : undefined;
  const history = ready?.history && ready.history.length > 2 ? ready.history : undefined;
  const rows = ready?.outcomes.slice(0, history ? 3 : 5);

  return (
    <a ref={card} href={item.href} {...link} className={`${frame} flex flex-col bg-ink-card p-5`}>
      <span className="flex items-center justify-between gap-3 text-[13px]">
        <span className="font-bold text-gold">{item.platform}</span>
        <span className="flex items-center gap-1.5 text-subtle">
          {item.topic}
          <Icon name="external" size={13} />
        </span>
      </span>
      <span className="mt-2 text-[17px] font-bold leading-snug">{item.question}</span>
      {odds === 'failed' ? (
        <span className="mt-auto text-[14px] text-muted">See the live odds on {item.platform}</span>
      ) : (
        <>
          <span className="mt-4 grid gap-2.5">
            {(rows ?? [0, 1, 2]).map((row, i) =>
              typeof row === 'number' ? (
                <span key={i} className="h-[26px] rounded bg-line/60" />
              ) : (
                <span key={row.name} className="block">
                  <span className="flex justify-between gap-3 text-[14px] leading-tight">
                    <span className="truncate text-muted">{row.name}</span>
                    <span className="font-bold tabular-nums">{percent(row.chance)}</span>
                  </span>
                  <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-line">
                    <span className="block h-full rounded-full bg-gold" style={{ width: `${row.chance * 100}%` }} />
                  </span>
                </span>
              ),
            )}
          </span>
          {history && rows && <Trend name={rows[0].name} points={history} />}
        </>
      )}
      <span className="sr-only"> Opens on {item.platform} in a new tab</span>
    </a>
  );
}

/** The leader's chance over time. Point at it to read a day; the figures above carry the same news. */
function Trend({ name, points }: { name: string; points: NonNullable<Odds['history']> }) {
  const [at, setAt] = useState<number>();
  const values = points.map((p) => p.chance);
  const low = Math.min(...values);
  const range = Math.max(...values) - low || 1;
  const x = (i: number) => (i / (points.length - 1)) * 100;
  const y = (v: number) => 94 - ((v - low) / range) * 88;
  const move = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.round(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * (points.length - 1)));
  };
  const spot = at === undefined ? undefined : points[at];

  return (
    <span className="mt-auto block pt-3" aria-hidden>
      <span className="relative block h-[52px]" onPointerMove={move} onPointerLeave={() => setAt(undefined)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="block size-full overflow-visible text-gold">
          <polyline
            points={points.map((p, i) => `${x(i)},${y(p.chance)}`).join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {at !== undefined && spot && (
          <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold ring-2 ring-ink-card" style={{ left: `${x(at)}%`, top: `${y(spot.chance)}%` }} />
        )}
      </span>
      <span className="mt-1.5 block truncate text-[12px] text-subtle">
        {spot ? `${name}, ${day(spot.time)}: ${percent(spot.chance)}` : `${name} since ${day(points[0].time)}`}
      </span>
    </span>
  );
}
