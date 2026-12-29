import type { Metadata } from 'next';
import Link from 'next/link';
import { PostCard } from '@/components/blog/PostCard';
import { PostPhoto } from '@/components/blog/PostPhoto';
import { LiveNav } from '@/components/live/LiveNav';
import { NewsletterForm } from '@/components/live/NewsletterForm';
import { UntilOver } from '@/components/live/LiveDate';
import { VirtualEventCard } from '@/components/live/VirtualEventCard';
import { SourceLine } from '@/components/news/SourceLine';
import { StoryRow } from '@/components/news/StoryRow';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { liveSchedule, upcomingLive } from '@/data/live';
import { formatPostDate, getPosts, postImage } from '@/lib/daily';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Live: agentic finance news, Virtual Events and newsletter',
  description: 'Agentic Finance between events: the day’s news on AI agents in finance, Virtual Events (X Spaces and webinars) and a monthly newsletter.',
  path: '/live',
});

/** Live as a media desk (Tal's review, 26 Nov 2026): the lead story, the latest news, the next Virtual Events and the newsletter. */
export default function LivePage() {
  const [lead, ...latest] = getPosts();
  const upcoming = [
    ...upcomingLive(liveSchedule.spaces).map((item) => ({ item, kind: 'space' as const })),
    ...upcomingLive(liveSchedule.webinars).map((item) => ({ item, kind: 'webinar' as const })),
  ].sort((a, b) => Date.parse(a.item.startsAt) - Date.parse(b.item.startsAt));
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Live' }]}
        eyebrow="Live"
        title="Agentic finance, as it happens."
        lede="The day’s news on AI agents in finance, Virtual Events on X and online, and a monthly newsletter."
        footer={<LiveNav current="overview" />}
      />

      <Section className="!pt-12">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            {lead ? (
              <article className="edge-gold relative flex flex-col rounded-2xl border border-line-strong bg-ink-card p-7 sm:p-10">
                <div className="relative mb-7 aspect-[16/9] overflow-hidden rounded-xl border border-line bg-ink">
                  <PostPhoto img={postImage(lead)} preload credit="bottom-right" sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </div>
                <p className="mono-label text-gold">
                  Lead story · <time dateTime={lead.date}>{formatPostDate(lead)}</time>
                </p>
                <h2 className="display-tight mt-5 text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)]">
                  <Link href={`/live/news/${lead.slug}`} className="hover:text-gold">
                    {lead.title}
                  </Link>
                </h2>
                <SourceLine post={lead} className="mt-4 !text-[15px]" />
                <p className="lede mt-5">{lead.summary}</p>
                <p className="mt-5 border-l-2 border-gold pl-4 text-paper/85">
                  <span className="mono-label mr-2 text-gold">Why it matters</span>
                  {lead.whyItMatters}
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <ButtonLink href={`/live/news/${lead.slug}`}>Read our summary</ButtonLink>
                  {/* Wraps when the publisher's name is too long for one line on a phone. */}
                  <ButtonLink href={lead.sourceUrl} variant="outline" className="!whitespace-normal py-2 text-center">
                    Original at {lead.sourceName.split(' (')[0]}
                  </ButtonLink>
                </div>
              </article>
            ) : null}
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-line bg-ink-card p-6">
                <p className="mono-label">Latest</p>
                <ul className="mt-3 flex flex-col divide-y divide-line">
                  {latest.slice(0, 5).map((p) => (
                    <li key={p.slug} className="py-3">
                      <StoryRow
                        post={p}
                        meta={
                          <p className="mono-label mb-1">
                            <time dateTime={p.date}>{formatPostDate(p)}</time>
                          </p>
                        }
                      />
                    </li>
                  ))}
                </ul>
                <Link href="/live/news" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold hover:text-gold-bright">
                  News archive <Icon name="arrow-right" size={14} />
                </Link>
              </div>
              <div className="rounded-2xl border border-gold/40 bg-gold/[0.05] p-6">
                <p className="mono-label text-gold">Monthly newsletter</p>
                <p className="mt-2 text-lg font-semibold">Receive the latest insights every month.</p>
                <div className="mt-4">
                  <NewsletterForm compact />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {upcoming.length ? (
        <Section bordered tone="raised">
          <Container>
            <SectionHeader
              eyebrow="Virtual Events"
              title="X Spaces and webinars."
              lede="Each date is confirmed on X before the session."
              action={
                <ButtonLink href="/live/virtual-events" variant="outline">
                  Virtual Events
                </ButtonLink>
              }
            />
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {upcoming.map(({ item, kind }) => (
                <UntilOver key={item.id} item={item}>
                  <li>
                    <VirtualEventCard item={item} kind={kind} />
                  </li>
                </UntilOver>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section bordered>
        <Container>
          <SectionHeader
            eyebrow="News"
            title="More from the news desk."
            action={
              <ButtonLink href="/live/news" variant="outline">
                All news
              </ButtonLink>
            }
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

    </>
  );
}
