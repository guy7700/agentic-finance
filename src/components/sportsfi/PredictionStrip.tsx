'use client';

import { useRef } from 'react';
import type { LinkedPrediction, OddsPrediction } from '@/data/sportsfi';
import { Icon } from '../ui/Icon';
import { Container } from '../ui/Layout';
import { OddsCard } from './OddsCard';

const rowClass = 'no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:px-0';

/**
 * Open predictions with their odds on the card, then the platforms whose terms keep their odds on
 * their own site. It stands still, so the cards are easy to hit: swipe, scroll, or use the arrows.
 */
export function PredictionStrip({ withOdds, linked }: { withOdds: OddsPrediction[]; linked: LinkedPrediction[] }) {
  const row = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.75, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section aria-labelledby="predictions-title">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 id="predictions-title" className="display text-[length:var(--text-display-sm)]">
              Live from the prediction markets
            </h2>
            <p className="mt-2 text-[14px] text-subtle">Tap a card to open that prediction. Information, not advice.</p>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                aria-label={dir < 0 ? 'Previous predictions' : 'More predictions'}
                onClick={() => move(dir)}
                className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <Icon name={dir < 0 ? 'arrow-left' : 'arrow-right'} size={18} />
              </button>
            ))}
          </div>
        </div>
        <ul ref={row} className={`${rowClass} mt-6`}>
          {withOdds.map((p) => (
            <li key={p.href} className="w-[306px] shrink-0 snap-start">
              <OddsCard item={p} />
            </li>
          ))}
        </ul>
        {linked.length > 0 && (
          <>
            <h3 className="mt-8 text-[15px] font-bold">See the odds on their own sites</h3>
            <ul className={`${rowClass} mt-3`}>
              {linked.map((p) => (
                <li key={p.href} className="w-[240px] shrink-0 snap-start">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="flex h-full flex-col rounded-[14px] border border-line-strong bg-ink-card px-4 py-3.5 transition-colors hover:border-gold"
                  >
                    <span className="flex items-center justify-between gap-3 text-[13px]">
                      <span className="font-bold text-gold">{p.platform}</span>
                      <Icon name="external" size={13} className="text-subtle" />
                    </span>
                    <span className="mt-1.5 text-[14px] font-medium leading-snug">{p.question}</span>
                    <span className="mt-auto pt-1.5 text-[12px] text-subtle">{p.topic}</span>
                    <span className="sr-only"> Opens in a new tab</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>
    </section>
  );
}
