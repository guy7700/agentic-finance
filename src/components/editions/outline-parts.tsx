import Link from 'next/link';
import type { ReactNode } from 'react';
import { primaryActions } from '@/config/site';
import { landingSpeakerSlugs, landingUseCaseLogos, landingWallLogos, partnerInclusions } from '@/data/event-landing';
import { getOrganization, useCases } from '@/data/partners';
import { eventDate, upcoming2027, type Upcoming2027 } from '@/data/upcoming-2027';
import { cn } from '@/lib/cn';
import { companyHref } from '@/lib/companies';
import { getSpeaker, speakersForEdition } from '@/lib/content';
import { speakerThumb } from '@/lib/paths';
import { LogoWall, type LogoItem } from '../partners/LogoWall';
import { UseCaseCard } from '../partners/UseCaseCard';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Container, Eyebrow } from '../ui/Layout';
import { EventSpeakerCard } from './EventSpeakerCard';

/** The sections the Miami outline and The Odds Miami: SportsFi page have in common. */

export const partnerHref = primaryActions.partner.href;
export const card = 'rounded-[18px] border border-line-strong bg-ink-card';

/** The organisations with these ids, each linked to its own page. */
export function logos(ids: string[]): LogoItem[] {
  return ids
    .map((id) => getOrganization(id))
    .filter((o) => o !== undefined)
    .map((o) => ({ ...o, href: companyHref(o.id) }));
}

/** A section heading with a short note on the right, as in the draft. */
export function Head({ id, title, note, action }: { id?: string; title: ReactNode; note?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <h2 id={id} className="display max-w-3xl text-[length:var(--text-display-md)]">
        {title}
      </h2>
      {note || action ? (
        <div className="flex max-w-md flex-col items-start gap-4 lg:items-end">
          {note ? <p className="text-[15px] text-subtle">{note}</p> : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}

/** Speakers: this event's own first, then past speakers, labelled as such. */
export function OutlineSpeakers({ event, pastSlugs = landingSpeakerSlugs }: { event: Upcoming2027; pastSlugs?: string[] }) {
  const d = eventDate(event);
  const eventSpeakers = speakersForEdition(event.editionSlug);
  const pastSpeakers = pastSlugs.map((s) => getSpeaker(s)).filter((s) => s !== undefined);
  return (
    <section id="speakers" aria-labelledby="speakers-title" className="border-y border-line bg-ink-raised py-20 lg:py-24">
      <Container>
        {eventSpeakers.length ? (
          <>
            <Eyebrow className="mb-5">
              Speaking at {event.name} · {d.medium}
            </Eyebrow>
            <Head
              id="speakers-title"
              title={
                <>
                  Speakers <span className="serif-accent">in {event.city}</span>
                </>
              }
              action={<ButtonLink href="/speakers/nominate">Nominate a speaker</ButtonLink>}
            />
            <ul className={cn('mt-9 grid auto-rows-fr gap-5', eventSpeakers.length > 1 && 'lg:grid-cols-2')}>
              {eventSpeakers.map((s) => (
                <li key={s.slug} className="reveal">
                  <EventSpeakerCard speaker={s} wide={eventSpeakers.length === 1} />
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <div className={eventSpeakers.length ? 'mt-14' : undefined}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              {eventSpeakers.length ? <Eyebrow className="mb-3">From past editions</Eyebrow> : null}
              <h2 id={eventSpeakers.length ? undefined : 'speakers-title'} className="display text-[length:var(--text-display-sm)]">
                {eventSpeakers.length ? 'Past speakers' : 'Speakers'} <span className="serif-accent">at our conferences</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/speakers" variant="outline">
                All speakers
              </ButtonLink>
              {eventSpeakers.length ? null : <ButtonLink href="/speakers/nominate">Nominate a speaker</ButtonLink>}
            </div>
          </div>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {pastSpeakers.map((s) => (
              <li key={s.slug}>
                <Link href={`/speakers/${s.slug}`} className={cn(card, 'group flex h-full items-center gap-4 p-3 sm:p-4 transition-colors hover:border-gold/60')}>
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-ink">
                    <Img
                      src={speakerThumb(s.photo)}
                      alt=""
                      fill
                      sizes="64px"
                      position="50% 22%"
                      className="object-cover grayscale-[0.5] transition-[filter] duration-500 group-hover:grayscale-0"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold leading-tight group-hover:text-gold">{s.name}</span>
                    <span className="mt-1 block text-[13.5px] leading-snug text-subtle">
                      {s.title}, {s.organization}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Partners: what a partnership includes, who has partnered, what one received, and the call. */
export function OutlinePartners({ event, wallLogos = landingWallLogos }: { event: Upcoming2027; wallLogos?: string[] }) {
  const etoro = useCases.find((u) => u.slug === 'etoro');
  return (
    <section id="partners" aria-labelledby="partners-title" className="pb-20 lg:pb-24">
      <Container className="flex flex-col gap-16">
        <div id="how-we-help">
          <Head id="partners-title" title="How we help you achieve your goals" note="What can your partnership look like?" />
          <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {partnerInclusions.map((p, i) => (
              <li key={p.title} className={cn(card, 'reveal flex flex-col overflow-hidden', i < 4 ? 'lg:col-span-3' : 'lg:col-span-4', i === partnerInclusions.length - 1 && 'sm:max-lg:col-span-2')}>
                <div className="relative aspect-[16/9]">
                  <Img src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" position={p.image.position} className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="display text-[13px] !tracking-[0.14em] text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="text-[15px] text-muted">{p.body}</p>
                  <p className="mt-auto flex items-start gap-2 pt-3 text-[13px] leading-snug text-gold-bright">
                    <Icon name="check" size={16} className="mt-px shrink-0" />
                    <span>Delivered: {p.proof}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h3 className="display text-[length:var(--text-display-sm)]">
                Partners <span className="serif-accent">at our conferences</span>
              </h3>
              <p className="mt-2 text-[15px] text-subtle">Companies at our past events. Each one has its own page.</p>
            </div>
            <ButtonLink href="/partners" variant="outline">
              All partners
            </ButtonLink>
          </div>
          <LogoWall items={logos(wallLogos)} className="mt-7" />
        </div>

        {etoro ? (
          <div id="use-cases">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <Eyebrow className="mb-3">Use case</Eyebrow>
                <h3 className="display text-[length:var(--text-display-sm)]">
                  What partners received <span className="serif-accent">in Singapore</span>
                </h3>
              </div>
              <ButtonLink href="/partners#achievements" variant="outline">
                Achievements of our partners
              </ButtonLink>
            </div>
            <LogoWall items={logos(landingUseCaseLogos)} columns="wide" className="mt-7" />
            <UseCaseCard useCase={etoro} featured className="mt-5" />
          </div>
        ) : null}

        <div className={cn(card, 'flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between sm:px-8')}>
          <p className="display text-[clamp(1.35rem,1.1rem+0.9vw,1.85rem)]">Want your company in the room in {event.city}?</p>
          <ButtonLink href={partnerHref} size="lg">
            Book a partnership call
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** 2027 Global Exposure: every edition, this one highlighted. */
export function OutlineExposure({ event }: { event: Upcoming2027 }) {
  return (
    <section id="where-2027" aria-labelledby="where-2027-title" className="border-t border-line bg-ink-raised py-20 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>2027 Global Exposure</Eyebrow>
            <h2 id="where-2027-title" className="display mt-5 text-[length:var(--text-display-md)]">
              Where will you be in <span className="serif-accent">2027?</span>
            </h2>
            <p className="lede mt-6 max-w-lg">Each edition runs during a major industry week, from Asia to Europe, the Gulf and the Americas.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/events" size="lg">
                Our events
              </ButtonLink>
              <ButtonLink href="/events/2027/meetings" variant="outline" size="lg">
                Tell us where you’ll be
              </ButtonLink>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {upcoming2027.map((c) => {
              const here = c.slug === event.slug;
              const cd = eventDate(c);
              return (
                <li key={c.slug} className={cn('group relative aspect-[4/3] overflow-hidden rounded-[18px] border', here ? 'border-gold' : 'border-line-strong')}>
                  <Link href={c.path} className="absolute inset-0 z-10" aria-label={`${c.name}, ${cd.medium}`} aria-current={here ? 'page' : undefined} />
                  <Img
                    src={c.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 17vw, (min-width: 640px) 33vw, 50vw"
                    position={c.image.position}
                    className="object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                  />
                  <span aria-hidden className="scrim-bottom absolute inset-x-0 bottom-0 h-3/4" />
                  <span className="absolute inset-x-3 bottom-3 flex flex-col [text-shadow:0_1px_6px_rgb(0_0_0/0.8)]">
                    <span className="mono-label text-gold">{cd.short}</span>
                    <span className="text-base font-bold leading-tight">{c.city}</span>
                    <span className="text-xs text-paper/80">{c.cardName ?? c.context}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
