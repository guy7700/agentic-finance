'use client';

import { useEffect, useRef, useState } from 'react';
import type { PostImage } from '@/lib/daily';
import { cn } from '@/lib/cn';
import { Img } from '../ui/Img';

type CreditCorner = 'top-left' | 'top-right' | 'bottom-right';

const corner: Record<CreditCorner, string> = {
  'top-left': 'left-3 top-3',
  'top-right': 'right-3 top-3',
  'bottom-right': 'bottom-3 right-3',
};

/**
 * A post's picture, filling its box. The publisher's own image (loaded from their site, with a small
 * "Image: <outlet>" credit on it) when there is one; if it fails to load, or they remove it, our
 * News Desk artwork takes its place.
 */
export function PostPhoto({
  img,
  sizes,
  className,
  describe,
  credit,
  preload,
}: {
  img: PostImage;
  sizes: string;
  className?: string;
  /** Give the picture its alt text; off where the picture is decorative (cards). */
  describe?: boolean;
  /** Where the credit sits on a publisher's image; omit to leave it off (when the outlet is named beside it). */
  credit?: CreditCorner;
  preload?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // An image that failed before React attached its handlers never fires onError again.
  useEffect(() => {
    const el = ref.current;
    if (el?.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (!img.remote || failed) {
    const own = img.remote ? img.fallback : img;
    if (!own) return null;
    return (
      <Img
        src={own.src}
        alt={describe ? own.alt : ''}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? 'high' : undefined}
        position={own.position}
        className={className}
      />
    );
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- the publisher's image, served from their site */}
      <img
        ref={ref}
        src={img.src}
        alt={describe ? img.alt : ''}
        loading={preload ? 'eager' : 'lazy'}
        fetchPriority={preload ? 'high' : undefined}
        decoding="async"
        referrerPolicy="no-referrer-when-downgrade"
        onError={() => setFailed(true)}
        className={cn('absolute inset-0 size-full', className)}
      />
      {credit && img.credit ? (
        <span
          className={cn(
            'pointer-events-none absolute z-[1] rounded-full bg-ink-deep/75 px-2.5 py-1 text-[10px] font-medium tracking-wide text-paper/85 backdrop-blur-sm',
            corner[credit],
          )}
        >
          {img.credit}
        </span>
      ) : null}
    </>
  );
}
