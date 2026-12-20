'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { asset } from '@/lib/paths';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

type VideoPlayerProps = {
  src: string;
  poster: string;
  title: string;
  duration?: string;
  hasAudio?: boolean;
  className?: string;
  /** Load the poster eagerly when the player is above the fold. */
  eager?: boolean;
};

/**
 * Click-to-play video: only the poster loads until the visitor asks for the
 * film. Native controls once playing; paused when the route is hidden.
 */
export function VideoPlayer({ src, poster, title, duration, hasAudio = true, className, eager }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const v = videoRef.current;
    return () => v?.pause();
  }, [playing]);

  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-2xl border border-line bg-ink-deep', className)}>
      {playing ? (
        <video
          ref={videoRef}
          src={asset(src)}
          poster={asset(poster)}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-contain"
          aria-label={title}
        >
          Your browser does not support embedded video.{' '}
          <a href={asset(src)} className="text-gold underline">
            Download the video
          </a>
          .
        </video>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block h-full w-full text-left">
          <Img src={poster} alt="" fill loading={eager ? 'eager' : undefined} sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_0_0_10px_rgb(209_182_121/0.18)] transition-transform duration-500 group-hover:scale-105 sm:size-24">
              <Icon name="play" size={26} />
            </span>
          </span>
          <span className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-7">
            <span className="line-clamp-1 text-sm font-semibold leading-tight sm:line-clamp-none sm:text-2xl">{title}</span>
            <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-paper/80">
              <Icon name={hasAudio ? 'volume' : 'volume-off'} size={14} />
              {duration}
            </span>
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
}

/**
 * Silent, looping background film (decorative). It loads once the page is
 * idle, only on wide screens unless `allScreens` is set, and never for
 * visitors who prefer reduced motion or have Data Saver on. Paused whenever
 * the route is hidden. `className` styles a wrapper (position, opacity), so
 * the fade-in rises to that opacity instead of flashing at full strength.
 */
/** `narrowOnly` plays it only below 1024px (the home hero, where wide screens show the agent network instead). */
export function AmbientVideo({ src, className, allScreens, narrowOnly }: { src: string; className?: string; allScreens?: boolean; narrowOnly?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isWide = window.matchMedia('(min-width: 1024px)').matches;
    const wide = allScreens || isWide;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduce || !wide || saveData || (narrowOnly && isWide)) return;
    const start = () => setActive(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 1200);
    return () => clearTimeout(t);
  }, [allScreens, narrowOnly]);

  useLayoutEffect(() => {
    const v = ref.current;
    if (!active || !v) return;
    v.play().catch(() => {});
    return () => v.pause();
  }, [active]);

  if (!active) return null;
  return (
    <div aria-hidden className={cn('motion-reduce:hidden', className)}>
      <video
        ref={ref}
        className="h-full w-full object-cover motion-safe:animate-[af-fade-in_1.2s_ease-out]"
        src={asset(src)}
        muted
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
      />
    </div>
  );
}
