'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { OddsPrediction } from '@/data/sportsfi';
import { loadOdds, type Odds, type Point } from '@/lib/live-odds';
import { asset } from '@/lib/paths';
import { Icon } from '../ui/Icon';

const frame = 'relative block h-[320px] overflow-hidden rounded-[14px] border border-line-strong transition-colors hover:border-gold';
const link = { target: '_blank', rel: 'noopener noreferrer nofollow' } as const;
const percent = (chance: number) => (chance > 0 && chance < 0.01 ? '<1%' : `${Math.round(chance * 100)}%`);
const day = (time: number) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

/** Each platform's own logo in the site's gold. Kept out of /images/logos/, which CSS turns white. */
const logos: Record<string, { src: string; width: number; height: number }> = {
  Manifold: { src: '/images/platforms/manifold-gold.svg', width: 99, height: 20 },
  Hyperliquid: { src: '/images/platforms/hyperliquid-gold.svg', width: 102, height: 16 },
  Rain: { src: '/images/platforms/rain-gold.svg', width: 105, height: 16 },
  Myriad: { src: '/images/platforms/myriad-gold.svg', width: 76, height: 20 },
};

/** Leader first. Checked for colour blindness against the card; each line also carries its figure. */
const lineColors = ['var(--color-gold)', '#3d8fe0', '#e0678c'];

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
  // Two outcomes mirror each other, so one line says it all.
  const leaders = ready?.outcomes.slice(0, ready.outcomes.length === 2 ? 1 : lineColors.length) ?? [];
  const charted = leaders.flatMap(({ name, chance, history }) => (history && history.length > 2 ? [{ name, chance, points: history }] : []));
  // All of them or none: a chart that left out the favourite would mislead.
  const lines = charted.length === leaders.length ? charted : [];
  const logo = logos[item.platform];

  return (
    <a ref={card} href={item.href} {...link} className={`${frame} flex flex-col bg-ink-card p-5`}>
      <span className="flex h-5 items-center justify-between gap-3 text-[13px]">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- a small SVG, nothing to optimise
          <img src={asset(logo.src)} width={logo.width} height={logo.height} alt={item.platform} className="shrink-0" />
        ) : (
          <span className="font-bold text-gold">{item.platform}</span>
        )}
        <span className="flex items-center gap-1.5 whitespace-nowrap text-[12px] text-subtle">
          {item.topic}
          <Icon name="external" size={13} />
        </span>
      </span>
      <span className="mt-2 text-[17px] font-bold leading-snug">{item.question}</span>
      {odds === 'failed' ? (
        <span className="mt-auto text-[14px] text-muted">See the live odds on {item.platform}</span>
      ) : lines.length ? (
        <Chart lines={lines} />
      ) : (
        <span className="my-auto grid gap-2.5 pt-2">
          {(ready?.outcomes.slice(0, 5) ?? [0, 1, 2, 3]).map((row, i) =>
            typeof row === 'number' ? (
              <span key={i} className="h-[27px] rounded bg-line/60" />
            ) : (
              <span key={row.name} className="block">
                <span className="flex items-baseline justify-between gap-3 text-[14px] leading-tight">
                  <span className={`truncate ${i === 0 ? 'font-medium' : 'text-muted'}`}>{row.name}</span>
                  <span className={`font-bold tabular-nums ${i === 0 ? 'text-[16px] text-gold' : ''}`}>{percent(row.chance)}</span>
                </span>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line">
                  <span className="block h-full rounded-full bg-gold" style={{ width: `${row.chance * 100}%` }} />
                </span>
              </span>
            ),
          )}
        </span>
      )}
      <span className="sr-only"> Opens on {item.platform} in a new tab</span>
    </a>
  );
}

const PLOT = 128;
const LABEL = 18;

/** Moves figures apart when lines end close together, keeping them inside the plot. */
function spread(tops: number[]) {
  const order = tops.map((top, i) => ({ top, i })).sort((a, b) => a.top - b.top);
  order.forEach((l, n) => (l.top = Math.max(l.top, n ? order[n - 1].top + LABEL : LABEL / 2)));
  order.reverse().forEach((l, n) => (l.top = Math.min(l.top, n ? order[n - 1].top - LABEL : PLOT - LABEL / 2)));
  return order.sort((a, b) => a.i - b.i).map((l) => l.top);
}

/** The leaders' chances over time. Point at it to read a day. */
function Chart({ lines }: { lines: { name: string; chance: number; points: Point[] }[] }) {
  const [at, setAt] = useState<number>();
  const all = lines.flatMap((l) => l.points);
  const start = Math.min(...all.map((p) => p.time));
  const end = Math.max(...all.map((p) => p.time));
  const low = Math.min(...all.map((p) => p.chance));
  const high = Math.max(...all.map((p) => p.chance));
  // Room for a step of 2 points at least, so a flat line stays flat.
  const pad = Math.max(0.01, (high - low) * 0.06);
  const floor = Math.max(0, low - pad);
  const top = Math.min(1, high + pad);
  const x = (time: number) => ((time - start) / (end - start || 1)) * 100;
  const y = (chance: number) => (1 - (chance - floor) / (top - floor)) * 100;
  /** A price holds until the next trade, so each line moves in steps. */
  const path = (points: Point[]) => points.map((p, i) => (i ? `H${x(p.time)}V${y(p.chance)}` : `M${x(p.time)} ${y(p.chance)}`)).join('');
  const valueAt = (points: Point[]) => (at === undefined ? points[points.length - 1] : points.findLast((p) => p.time <= at))?.chance;
  const move = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(start + Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * (end - start));
  };
  const shown = lines.map((l) => valueAt(l.points));
  const grid = [top, (top + floor) / 2, floor];
  const tops = spread(shown.map((v) => (y(v ?? floor) / 100) * PLOT));

  return (
    <>
      <span className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-0.5 text-[12px] leading-snug text-muted">
        {lines.map((l, i) => (
          <span key={l.name} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: lineColors[i] }} />
            {l.name}
            <span className="sr-only">{percent(l.chance)}</span>
          </span>
        ))}
      </span>
      <span className="mt-auto block" aria-hidden>
        <span className="flex" style={{ height: PLOT }}>
          <span className="relative block min-w-0 flex-1" onPointerMove={move} onPointerLeave={() => setAt(undefined)}>
            {grid.map((v) => (
              <span key={v} className="absolute inset-x-0 border-t border-dotted border-line-strong" style={{ top: `${y(v)}%` }} />
            ))}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              {lines.map((l, i) => (
                <path key={l.name} d={path(l.points)} fill="none" stroke={lineColors[i]} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              )).reverse()}
            </svg>
            {at !== undefined && <span className="absolute inset-y-0 border-l border-subtle/60" style={{ left: `${x(at)}%` }} />}
            {[...lines].reverse().map((l, n) => {
              const i = lines.length - 1 - n;
              const v = shown[i];
              return (
                v !== undefined && (
                  <span
                    key={l.name}
                    className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-ink-card"
                    style={{ left: `${at === undefined ? 100 : x(at)}%`, top: `${y(v)}%`, background: lineColors[i] }}
                  />
                )
              );
            })}
          </span>
          <span className="relative block w-[50px] shrink-0">
            {grid.map((v) => {
              const height = (y(v) / 100) * PLOT;
              // The scale gives way where a line's own figure sits.
              return (
                tops.every((t) => Math.abs(t - height) > 15) && (
                  <span key={v} className="absolute right-0 -translate-y-1/2 text-[10px] leading-none tabular-nums text-subtle" style={{ top: height }}>
                    {Math.round(v * 100)}%
                  </span>
                )
              );
            })}
            {lines.map((l, i) => {
              const v = shown[i];
              return (
                v !== undefined && (
                  <span
                    key={l.name}
                    className={`absolute right-0 -translate-y-1/2 font-bold leading-none tabular-nums ${i === 0 ? 'text-[19px]' : 'text-[14px]'}`}
                    style={{ top: tops[i], color: lineColors[i] }}
                  >
                    {percent(v)}
                  </span>
                )
              );
            })}
          </span>
        </span>
        <span className="mt-2 flex justify-between text-[12px] text-subtle">
          <span>{at === undefined ? `Since ${day(start)}` : day(at)}</span>
          <span>{at === undefined && 'Now'}</span>
        </span>
      </span>
    </>
  );
}
