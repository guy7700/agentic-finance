'use client';

import { useState } from 'react';
import { Icon, type IconName } from '../ui/Icon';

const ring =
  'flex size-9 items-center justify-center rounded-full border border-line-strong text-paper/80 transition-colors hover:border-gold hover:text-gold';

/** Share the article on LinkedIn, X, Telegram or WhatsApp, or copy its link (Tomer's template). */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links: { label: string; icon: IconName; href: string }[] = [
    { label: 'Share on LinkedIn', icon: 'linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'Share on X', icon: 'x', href: `https://x.com/intent/post?url=${u}&text=${t}` },
    { label: 'Share on Telegram', icon: 'telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    { label: 'Share on WhatsApp', icon: 'whatsapp', href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <ul className="flex items-center gap-2" aria-label="Share this article">
      {links.map((l) => (
        <li key={l.icon}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label} (opens in a new tab)`} className={ring}>
            <Icon name={l.icon} size={16} />
          </a>
        </li>
      ))}
      <li>
        <button type="button" onClick={copy} aria-label={copied ? 'Link copied' : 'Copy link'} className={ring}>
          <Icon name={copied ? 'check' : 'link'} size={16} />
        </button>
        <span role="status" className="sr-only">
          {copied ? 'Link copied' : ''}
        </span>
      </li>
    </ul>
  );
}
