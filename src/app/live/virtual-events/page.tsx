import type { Metadata } from 'next';
import { LiveNav } from '@/components/live/LiveNav';
import { NewsletterForm } from '@/components/live/NewsletterForm';
import { UntilOver } from '@/components/live/LiveDate';
import { PastSpace } from '@/components/live/PastSpace';
import { VirtualEventCard, type VirtualKind } from '@/components/live/VirtualEventCard';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { liveChannels, liveSchedule, pastLive, upcomingLive, type LiveItem } from '@/data/live';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Virtual Events: X Spaces and webinars on agentic finance',
  description:
    'Agentic Finance Virtual Events: X Spaces and webinars with the people putting AI agents to work in finance. Upcoming sessions and past episodes.',
  path: '/live/virtual-events',
});

const VALUE = [
  { title: 'Practitioners, not panels', body: 'Founders, bankers, investors and regulators on what they are building and deciding, one topic per session.' },
  { title: 'Ask on air', body: 'Listeners can request to speak on X, and every webinar ends with questions from the audience.' },
  { title: 'Between the events', body: 'The conversations of our summits continue online, open to anyone who wants to join.' },
];

/** X Spaces and webinars on one page (Tal, 29 Nov 2026); /live/spaces and /live/webinars forward here. */
export default function VirtualEventsPage() {
  // Upcoming soonest first, past latest first; a session moves to the past list once it has run.
  const byStart = (a: { item: LiveItem }, b: { item: LiveItem }) => Date.parse(a.item.startsAt) - Date.parse(b.item.startsAt);
  const tag = (kind: VirtualKind) => (item: LiveItem) => ({ item, kind });
  const upcoming = [...upcomingLive(liveSchedule.spaces).map(tag('space')), ...upcomingLive(liveSchedule.webinars).map(tag('webinar'))].sort(byStart);
  const past = [...pastLive(liveSchedule.spaces).map(tag('space')), ...pastLive(liveSchedule.webinars).map(tag('webinar'))].sort((a, b) => byStart(b, a));
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Live', href: '/live' }, { label: 'Virtual Events' }]}
        eyebrow="Live · Virtual Events"
        title="Virtual Events."
        lede="X Spaces and webinars with the people putting AI agents to work in finance: live, online and open to the whole community."
        actions={<ButtonLink href={liveChannels.x}>Follow on X</ButtonLink>}
        footer={<LiveNav current="virtual" />}
      />
      <Section className="!pt-12">
        <Container>
          {upcoming.length ? (
            <>
              <SectionHeader eyebrow="Upcoming" title="Next sessions." lede="Each date is confirmed on X before the session." size="md" />
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {upcoming.map(({ item, kind }) => (
                  <UntilOver key={item.id} item={item}>
                    <li>
                      <VirtualEventCard item={item} kind={kind} />
                    </li>
                  </UntilOver>
                ))}
              </ul>
            </>
          ) : (
            <div className="grid gap-6 rounded-2xl border border-line bg-ink-card p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
              <p className="display-tight text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">New sessions are announced here, on X and in the monthly newsletter.</p>
              <NewsletterForm compact />
            </div>
          )}
          {past.length ? (
            <>
              <SectionHeader eyebrow="Past" title="Past sessions." size="md" className="mt-16" />
              <ul className="mt-8 grid gap-6">
                {past.map(({ item, kind }) => (
                  <li key={item.id}>{item.image ? <PastSpace item={item} /> : <VirtualEventCard item={item} kind={kind} />}</li>
                ))}
              </ul>
            </>
          ) : null}
        </Container>
      </Section>
      <Section bordered tone="raised">
        <Container>
          <SectionHeader title="Why join." size="md" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {VALUE.map((v) => (
              <li key={v.title} className="rounded-2xl border border-line bg-ink-card/60 p-6">
                <p className="text-lg font-semibold">{v.title}</p>
                <p className="mt-2 leading-relaxed text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-2xl border border-gold/40 bg-gold/[0.05] p-6 sm:p-8">
            <p className="text-lg font-semibold">Receive the latest insights every month, with every session as it is confirmed.</p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
