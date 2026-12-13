import { Icon } from '../ui/Icon';

/**
 * A locked preview of the Industry Map until the 1 January 2027 release: five columns of role blocks
 * with blank bars where company names and logos go. Decorative only; it shows no company, role or
 * function name, and the row counts are made up, not the map's own.
 */
const COLUMNS = [
  [5, 4, 4],
  [6, 5, 2],
  [3, 4, 4],
  [4, 5, 4],
  [5, 4, 4],
];
const WIDTHS = ['w-[78%]', 'w-[62%]', 'w-[70%]', 'w-[54%]', 'w-[66%]', 'w-[48%]'];

export function MapTeaser({ release }: { release: string }) {
  return (
    <figure className="relative mt-8 h-64 overflow-hidden rounded-2xl border border-line bg-ink-card/60 lg:h-auto lg:min-h-48 lg:flex-1" aria-label={`Preview of the Industry Map, out ${release}`}>
      {/* Out of the flow, so the box takes the height left beside the form and the map is cropped to it. */}
      <div aria-hidden className="absolute inset-x-4 top-4 grid grid-cols-5 gap-2 opacity-70 blur-[0.6px] sm:inset-x-5 sm:top-5 sm:gap-3">
        {COLUMNS.map((blocks, c) => (
          <div key={c} className="flex flex-col gap-2 sm:gap-3">
            <span className="h-1.5 w-3/5 rounded-full bg-gold/40" />
            {blocks.map((rows, b) => (
              <div key={b} className="rounded-md border border-line/70 bg-ink/40">
                <div className="flex items-center justify-between border-b border-gold/30 bg-gold/[0.08] px-1.5 py-1.5 sm:px-2">
                  <span className="h-1.5 w-2/3 rounded-full bg-gold/50" />
                  <span className="h-1.5 w-2 rounded-full bg-gold/30" />
                </div>
                <div className="flex flex-col gap-1.5 p-1.5 sm:p-2">
                  {Array.from({ length: rows }, (_, r) => (
                    <div key={r} className="flex items-center gap-1 sm:gap-1.5">
                      <span className="size-2 shrink-0 rounded-[3px] bg-white/15 sm:size-2.5" />
                      <span className={`h-1.5 rounded-full bg-white/10 ${WIDTHS[(c * 7 + b * 3 + r) % WIDTHS.length]}`} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-5 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ink/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright shadow-[0_10px_30px_rgb(0_0_0/0.5)]">
          <Icon name="lock" size={14} />
          Unlocks {release}
        </span>
      </figcaption>
    </figure>
  );
}
