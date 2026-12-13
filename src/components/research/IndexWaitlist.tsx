import type { ReactNode } from 'react';
import { Container, Section } from '../ui/Layout';
import { indexRelease } from '@/data/index-initiatives';
import { WaitlistForm } from './WaitlistForm';

/** The waitlist block shared by the three Index pages until the 1 January 2027 release. No company names. */
export function IndexWaitlist({
  item,
  title,
  body,
  facts,
  visual,
  after,
}: {
  item: string;
  title: string;
  body: string;
  facts?: [string, string][];
  visual?: ReactNode;
  /** Shown under the numbers, e.g. a locked preview. */
  after?: ReactNode;
}) {
  return (
    <Section className="!pt-12">
      <Container>
        <div className={`grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] ${after ? '' : 'lg:items-start'}`}>
          <div className="flex flex-col">
            {visual}
            <p className={`mono-label text-gold ${visual ? 'mt-8' : ''}`}>Out {indexRelease.date}</p>
            <h2 className="display-tight mt-3 text-[clamp(1.8rem,1.4rem+1.6vw,2.8rem)]">{title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{body}</p>
            {facts && (
              <dl className="mt-8 grid grid-cols-3 gap-4">
                {facts.map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-line bg-ink-card/60 p-5">
                    <dt className="sr-only">{label}</dt>
                    <dd className="font-mono text-3xl text-gold-bright">{value}</dd>
                    <dd className="mt-1 text-sm text-muted">{label}</dd>
                  </div>
                ))}
              </dl>
            )}
            {after}
          </div>
          <div className="rounded-2xl border border-gold/40 bg-gold/[0.05] p-6 sm:p-8">
            <p className="text-lg font-semibold">Join the waitlist</p>
            <p className="mt-1 mb-5 text-muted">Free. We email it to you on {indexRelease.date}.</p>
            <WaitlistForm item={item} release={indexRelease.date} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
