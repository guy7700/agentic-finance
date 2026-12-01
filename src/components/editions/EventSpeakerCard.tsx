import Link from 'next/link';
import type { Speaker } from '@/data/types';
import { cn } from '@/lib/cn';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

/**
 * A speaker announced for the event on this page. Set apart from past speakers on purpose
 * (user, 1 Dec 2026): a gold frame, a full-colour portrait, the date and the first paragraph
 * of the biography, where past speakers get small greyscale portraits.
 */
export function EventSpeakerCard({ speaker: s, label, wide }: { speaker: Speaker; label: string; wide?: boolean }) {
  const intro = s.bio?.split('\n\n')[0];
  return (
    <article
      className={cn(
        'edge-gold group relative grid overflow-hidden rounded-2xl border border-gold/55 bg-ink-card transition-colors duration-500 hover:border-gold',
        wide ? 'sm:grid-cols-[minmax(0,320px)_minmax(0,1fr)]' : 'sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)]',
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_100%_0%,rgb(209_182_121/0.12),transparent_70%)]" />
      <div className="relative aspect-square overflow-hidden bg-ink-raised sm:aspect-auto sm:min-h-[320px]">
        <Img
          src={s.photo}
          alt={s.photoAlt}
          fill
          sizes={wide ? '(min-width: 640px) 320px, 100vw' : '(min-width: 640px) 220px, 100vw'}
          position="50% 25%"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="relative flex flex-col p-7 sm:p-9">
        {/* The company logo sits in the card's top-right corner (user, 1 Dec 2026). */}
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
            <span aria-hidden className="size-1.5 rounded-full bg-gold" />
            {label}
          </span>
          {s.logo ? (
            <span className="relative block h-7 w-36 shrink-0 sm:h-9 sm:w-48">
              <Img src={s.logo} alt={s.organization} fill sizes="192px" className="object-contain object-right" />
            </span>
          ) : null}
        </div>
        <h3 className="display-tight mt-5 text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] transition-colors group-hover:text-gold">
          <Link href={`/speakers/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-offset-4">
            {s.name}
          </Link>
        </h3>
        <p className="mt-2 text-lg leading-snug text-paper/90">{s.title}</p>
        <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.08em] text-gold">{s.organization}</p>
        {intro ? <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-muted">{intro}</p> : null}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          Full profile
          <Icon name="arrow-right" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
