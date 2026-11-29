'use client';

import { useId, useState } from 'react';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

type Member = { name: string; role: string; photo: string };

/** The rest of the team behind a "Meet the team" button, so the founder section leads (Guy, 29 Nov 2026). */
export function TeamReveal({ members }: { members: Member[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="mt-12 flex flex-col items-center">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:border-gold hover:text-gold"
      >
        {open ? 'Hide the team' : 'Meet the team'}
        <Icon name="chevron-down" size={14} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className="mx-auto mt-10 flex w-full max-w-[22rem] flex-wrap justify-center gap-4 sm:max-w-2xl sm:gap-6"
      >
        {members.map((m) => (
          <li key={m.name} className="w-[calc(50%-0.5rem)] text-center sm:w-[calc((100%-3rem)/3)]">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
              <Img src={m.photo} alt={`${m.name}, ${m.role} at More & More`} fill sizes="(min-width: 640px) 210px, 170px" className="object-cover" />
            </div>
            <p className="mt-4 font-semibold">{m.name}</p>
            <p className="text-sm text-muted">{m.role}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
