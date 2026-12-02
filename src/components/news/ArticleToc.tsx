'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

export type TocItem = { id: string; label: string };

/**
 * "In this article": links to the article's sections (Tomer's template). The section being read is
 * marked with a gold rule; each target carries scroll-margin-top so its heading clears the header.
 */
export function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const onScroll = () => {
      // The last section whose top has passed a line just under the fixed header (where "In this article" lands it).
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      const line = header + 60;
      let current = targets[0].id;
      for (const el of targets) if (el.getBoundingClientRect().top <= line) current = el.id;
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = targets[targets.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  return (
    <nav aria-labelledby="toc-title" className="rounded-2xl border border-line bg-ink-raised p-6">
      <p id="toc-title" className="eyebrow">
        In this article
      </p>
      <ol className="mt-4 flex flex-col border-l border-line">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'location' : undefined}
              className={cn(
                '-ml-px block border-l-2 py-1.5 pl-4 text-[15px] transition-colors',
                active === i.id ? 'border-gold text-paper' : 'border-transparent text-muted hover:text-paper',
              )}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
