'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

/**
 * Muted, looping YouTube film behind a hero. Nothing loads from YouTube until
 * the page is idle, and never for visitors who prefer reduced motion, have
 * Data Saver on, or are on a narrow screen: they keep the poster photo.
 * Uses the privacy-enhanced domain, like the site's other YouTube embeds.
 * It stays invisible until YouTube reports that the film is playing, and hides
 * at once in any other state (buffering, paused, ended), so YouTube's spinner,
 * play button and end screen never show.
 */
export function YouTubeBackground({ id, title, className }: { id: string; title: string; className?: string }) {
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduce || !wide || saveData) return;
    const start = () => setActive(true);
    if ('requestIdleCallback' in window) {
      const h = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(h);
    }
    const t = setTimeout(start, 1200);
    return () => clearTimeout(t);
  }, []);

  // Follow the player's state through YouTube's postMessage API (1 = playing).
  useEffect(() => {
    if (!active) return;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      let msg: { event?: string; info?: unknown };
      try {
        msg = JSON.parse(e.data);
      } catch {
        return;
      }
      const state =
        msg.event === 'onStateChange' ? msg.info : msg.event === 'infoDelivery' ? (msg.info as { playerState?: number } | null)?.playerState : undefined;
      if (typeof state !== 'number') return;
      if (state === 1) {
        // YouTube shows its title and back / pause / next buttons over the film for about
        // four seconds after playback starts, even with controls off: wait them out.
        if (timer === undefined) timer = window.setTimeout(() => setPlaying(true), 5000);
      } else {
        // Anything but playing (buffering, cued, paused, ended, unstarted) can put YouTube's
        // spinner or play button in the middle of the frame: hide at once.
        window.clearTimeout(timer);
        timer = undefined;
        setPlaying(false);
      }
    };
    let timer: number | undefined;
    window.addEventListener('message', onMessage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };
  }, [active]);

  const send = (payload: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(payload), '*');

  if (!active) return null;
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    controls: '0',
    loop: '1',
    playlist: id,
    playsinline: '1',
    modestbranding: '1',
    rel: '0',
    disablekb: '1',
    iv_load_policy: '3',
    enablejsapi: '1',
    origin: window.location.origin,
  });
  return (
    <div aria-hidden className={cn('pointer-events-none overflow-hidden transition-opacity', playing ? 'opacity-100 duration-1000' : 'opacity-0 duration-0', className)}>
      {/* Cover the box at 16:9, then overscan by 20% so YouTube's title bar and corner logo sit outside the frame. */}
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${params.toString()}`}
        title={title}
        tabIndex={-1}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        ref={frame}
        // Subscribe to state changes, and nudge playback in case autoplay was held back.
        onLoad={() => {
          send({ event: 'listening', id: id, channel: 'widget' });
          send({ event: 'command', func: 'mute', args: [] });
          send({ event: 'command', func: 'playVideo', args: [] });
        }}
        className="absolute left-1/2 top-1/2 h-[max(100%,56.25vw)] w-[max(100%,177.78vh)] -translate-x-1/2 -translate-y-1/2 scale-[1.2] border-0"
      />
    </div>
  );
}
