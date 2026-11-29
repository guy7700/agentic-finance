'use client';

import { useMemo, useState } from 'react';
import communityLogos from '@/data/community-logos.json';
import { cn } from '@/lib/cn';

export type CommunityLogo = {
  company: string;
  id: string;
  group: string;
  website: string;
  file: string;
  /** "white": shown as is on navy; "card": colour logo on a small white card; "plain": a light colour logo. */
  display: 'white' | 'card' | 'plain';
  generatedWhite: boolean;
  symbolOnly: boolean;
  /** Native size of a raster file, so it is never shown larger than it is. */
  width?: number;
  height?: number;
};

const logos = communityLogos as CommunityLogo[];
const norm = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
const TABS = [
  ['all', 'All'],
  ['startup', 'Startups'],
  ['vc', 'VCs'],
  ['company', 'Companies'],
  ['institution', 'Institutions'],
  ['ecosystem', 'Ecosystem'],
] as const;
/** Four rows on the widest grid; "Show all" opens the rest. */
const FIRST = 24;

function Logo({ l }: { l: CommunityLogo }) {
  const onCard = l.display === 'card';
  const size = onCard ? 'h-[20px] sm:h-[26px]' : 'h-[26px] sm:h-9';
  // An SVG scales cleanly to the set height. A raster keeps its native size as the upper limit.
  const img = l.width ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={l.file}
      alt={l.company}
      width={l.width}
      height={l.height}
      loading="lazy"
      decoding="async"
      className={cn('h-auto w-auto object-contain', onCard ? 'max-h-[20px] sm:max-h-[26px]' : 'max-h-[26px] sm:max-h-9', 'max-w-[120px] sm:max-w-[150px]')}
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={l.file} alt={l.company} loading="lazy" decoding="async" className={cn(size, 'w-auto max-w-[120px] object-contain sm:max-w-[150px]')} />
  );
  return onCard ? <span className="flex items-center rounded-lg bg-white px-2.5 py-1.5">{img}</span> : img;
}

/**
 * "Companies in our community" on /network: the logo pack's companies (src/data/community-logos.json,
 * built by scripts/community-logos.mjs), filterable by group, alphabetical within each group.
 * With `group`, only that group's members and no filter tabs (the /network/<group> pages); `extra`
 * adds logos from the site's own company records that the pack does not have.
 */
export function CommunityLogoWall({ group, extra = [] }: { group?: string; extra?: CommunityLogo[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('all');
  const [open, setOpen] = useState(false);
  const key = group ?? tab;
  const shown = useMemo(() => {
    const own = key === 'all' ? logos : logos.filter((l) => l.group === key);
    const seen = new Set(own.map((l) => norm(l.company)));
    return [...own, ...extra.filter((l) => !seen.has(norm(l.company)))].sort((a, b) => a.company.localeCompare(b.company));
  }, [key, extra]);
  const visible = open ? shown : shown.slice(0, FIRST);

  return (
    <div>
      <div role="tablist" aria-label="Filter companies" className={cn('flex flex-wrap gap-2', group && 'hidden')}>
        {TABS.map(([key, label]) => {
          const n = key === 'all' ? logos.length : logos.filter((l) => l.group === key).length;
          const on = tab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setTab(key);
                setOpen(false);
              }}
              className={cn(
                'rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors',
                on ? 'border-gold bg-gold text-ink' : 'border-line-strong text-paper/80 hover:border-gold hover:text-gold',
              )}
            >
              {label}
              <span className={cn('ml-1.5 font-medium', on ? 'text-ink/60' : 'text-muted')}>{n}</span>
            </button>
          );
        })}
      </div>

      <ul className={cn('grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6', !group && 'mt-8')}>
        {visible.map((l, i) => (
          // Collapsed on a phone: six rows of two, the rest behind "Show all".
          <li key={l.id} className={cn('border-b border-r border-line', !open && i >= FIRST / 2 && 'max-sm:hidden')}>
            <a
              href={l.website}
              target="_blank"
              rel="noopener noreferrer"
              title={l.company}
              className="flex h-[96px] flex-col items-center justify-center gap-2 px-3 transition-colors hover:bg-white/[0.03] sm:h-[112px]"
            >
              <Logo l={l} />
              {l.symbolOnly ? <span className="max-w-full truncate text-[11px] text-muted">{l.company}</span> : null}
            </a>
          </li>
        ))}
      </ul>

      {shown.length > FIRST ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="rounded-full border border-line-strong px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper hover:border-gold hover:text-gold"
          >
            {open ? 'Show fewer' : `Show all ${shown.length}`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
