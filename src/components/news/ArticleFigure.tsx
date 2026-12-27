'use client';

import { useEffect, useRef, useState } from 'react';
import type { PostImage } from '@/lib/daily';
import { Img } from '../ui/Img';

/**
 * The article's main picture, 16:9, with its caption on the left and its credit on the right
 * (Tomer's template). The publisher's own image when there is one; if it fails to load, our
 * News Desk artwork takes its place and the caption and credit switch with it.
 */
export function ArticleFigure({ img }: { img: PostImage }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // An image that failed before React attached its handlers never fires onError again.
  useEffect(() => {
    const el = ref.current;
    if (el?.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  const shown = img.remote && failed ? img.fallback : img;
  if (!shown) return null;

  return (
    <figure>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-ink-raised">
        {shown.remote ? (
          // eslint-disable-next-line @next/next/no-img-element -- the publisher's image, served from their site
          <img
            ref={ref}
            src={shown.src}
            alt={shown.alt}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer-when-downgrade"
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <Img src={shown.src} alt={shown.alt} fill preload sizes="(min-width: 1024px) 760px, 100vw" position={shown.position} className="object-cover" />
        )}
      </div>
      {shown.caption || shown.credit ? (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px] text-subtle">
          {shown.caption ? <span>{shown.caption}</span> : null}
          {shown.credit ? <span className="ml-auto">{shown.credit}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
