import { Montserrat } from 'next/font/google';
import {
  landingAudience,
  landingFaqs,
  landingFormat,
  landingQuestions,
  landingStripLogos,
} from '@/data/event-landing';
import { contextDates, contextLine, eventDate, eventPlan, type Upcoming2027 } from '@/data/upcoming-2027';
import { categoryViews } from '@/lib/category-views';
import { cn } from '@/lib/cn';
import { ApplyButton } from '../events/ApplyButton';
import { AmbientVideo } from '../media/VideoPlayer';
import { YouTubeBackground } from '../media/YouTubeBackground';
import { LogoMarqueeRows } from '../partners/LogoWall';
import { Accordion } from '../ui/Accordion';
import { ButtonLink, TextLink } from '../ui/Button';
import { CtaBand } from '../ui/CtaBand';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Container, Eyebrow, SectionHeader } from '../ui/Layout';
import { CountdownBoxes } from './CountdownBoxes';
import { EventJsonLd } from './EventJsonLd';
import { card, Head, logos, OutlineExposure, OutlinePartners, OutlineSpeakers, partnerHref } from './outline-parts';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-montserrat', display: 'swap' });

const PAGE_NAV = [
  { href: '#about', label: 'About' },
  { href: '#categories', label: 'Categories' },
  { href: '#speakers', label: 'Speakers' },
  { href: '#partners', label: 'Partners' },
  { href: '#faq', label: 'FAQ' },
];

/**
 * One 2027 event page on the outline of the "The Odds Miami SportsFi" draft (Guy, 16 Dec 2026):
 * countdown and facts beside the title, then the day, the categories as cards, the speakers, why
 * the city, and everything for partners in one section. It shows the same content, from the same
 * event record, as EventLandingPage. An event opts in with `layout: 'outline'` in upcoming-2027.ts.
 * The Odds Miami: SportsFi has its own page (sportsfi/SportsFiPage) built from the same parts.
 */
export function EventOutlinePage({ event }: { event: Upcoming2027 }) {
  const d = eventDate(event);
  const anchorDates = contextDates(event);
  const faqs = landingFaqs(event);
  const facts = [
    { label: 'Date', value: d.long },
    { label: 'Time', value: d.time },
    { label: 'City', value: event.city },
    { label: 'Week', value: contextLine(event, true) },
    ...(event.attendees ? [{ label: 'Guests', value: `Up to ${event.attendees}, curated` }] : []),
    { label: 'Access', value: 'Invitation only. No tickets' },
  ];

  return (
    <div className={cn(montserrat.variable, 'theme-outline')}>
      {/* 01 Hero: the title and actions on the left, the countdown and the facts on the right */}
      <header id="hero" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          {event.heroVideo ? (
            <AmbientVideo src={event.heroVideo.src} allScreens className="absolute inset-0 h-full w-full opacity-40" />
          ) : (
            <>
              <Img
                src={event.image.src}
                alt=""
                fill
                preload
                sizes="100vw"
                position={event.image.position}
                className={cn('object-cover opacity-30', event.heroYouTube && 'lg:hidden')}
              />
              {event.heroYouTube ? (
                <div className="absolute inset-0 opacity-40">
                  <YouTubeBackground id={event.heroYouTube.id} title={event.heroYouTube.title} className="absolute inset-0" />
                </div>
              ) : null}
            </>
          )}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgb(22_33_63/0.85)_0%,rgb(7_11_22/0.75)_60%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <Container className="pb-16 pt-[calc(var(--header-h)+16px)] lg:pb-20">
          <nav aria-label="On this page" className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <ul className="flex w-max gap-6 sm:gap-7">
              {PAGE_NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-flex min-h-11 items-center text-[12px] font-medium uppercase tracking-[0.12em] text-subtle transition-colors hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
            <div className="flex flex-col items-start gap-7">
              <p className="rounded-full border border-[#3a3220] bg-[#14110a] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                {event.context} · {d.long}
              </p>
              <h1 className="display">
                <span className="block text-[clamp(2.6rem,1.1rem+6.2vw,6.25rem)] !font-black uppercase leading-[0.92] tracking-[-0.02em] text-gold">
                  {event.name.replace(` ${event.city}`, '')}
                </span>{' '}
                <span className="serif-accent mt-3 block !text-[clamp(2.5rem,1.6rem+3.2vw,4.5rem)] !leading-none !text-paper">{event.city}</span>
              </h1>
              <p className="lede max-w-xl">{event.subtitle}</p>
              <div className="flex flex-wrap gap-3.5">
                <ApplyButton event={event} />
                <ButtonLink href={partnerHref} variant="outline" size="lg">
                  Partner with us
                </ButtonLink>
              </div>
            </div>

            <aside id="join" aria-labelledby="join-title" className="flex w-full flex-col gap-4">
              <div className={cn(card, 'p-5 sm:p-7')}>
                <div className="flex items-center justify-between gap-4">
                  <h2 id="join-title" className="text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                    The Summit starts in
                  </h2>
                  <p className="text-right text-[12px] uppercase tracking-[0.08em] text-subtle">
                    {d.medium} · {event.tz}
                  </p>
                </div>
                <CountdownBoxes startsAt={event.startsAt} className="mt-5" />
              </div>
              <div className={cn(card, 'px-5 py-2 sm:px-7')}>
                <dl className="divide-y divide-line">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-baseline justify-between gap-5 py-3.5">
                      <dt className="text-[13px] uppercase tracking-[0.12em] text-subtle">{f.label}</dt>
                      <dd className="text-right font-medium">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-line py-3.5 text-[13px] text-subtle">
                  {event.luma ? 'Registration opens on Luma. Every request is reviewed.' : 'Every request is reviewed.'}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </header>

      {/* 02 Partner logos: two rows under the hero (Tal, 26 Nov 2026), where the draft has its ticker */}
      <section aria-label="Partners and organisations at our conferences" className="border-y border-line bg-ink-raised py-7">
        <Container wide>
          <LogoMarqueeRows items={logos(landingStripLogos)} />
        </Container>
      </section>

      {/* 03 About the day, with who is in the room beside it */}
      <section id="about" aria-labelledby="about-title" className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <Eyebrow>About the event</Eyebrow>
              <h2 id="about-title" className="display mt-5 text-[clamp(2.1rem,1.5rem+2.4vw,3.4rem)]">
                One afternoon. <span className="serif-accent">One room.</span>
              </h2>
              <p className="lede mt-6 max-w-2xl">
                An afternoon {contextLine(event)}, built for the people who set agent strategy at banks, exchanges, payment networks and funds, and the
                meetings that move deals forward.
              </p>
            </div>
            <div className={cn(card, 'px-7 py-3')}>
              <h3 className="pb-2.5 pt-3 text-[12px] font-bold uppercase tracking-[0.16em] text-subtle">Who is in the room</h3>
              <ul>
                {landingAudience.map((x) => (
                  <li key={x} className="border-t border-line py-3.5">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {eventPlan(event).map((p) => (
              <li key={p.title} className={cn(card, 'reveal flex flex-col gap-2.5 p-7')}>
                <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-gold">{p.when}</span>
                <h3 className="display-tight text-[1.4rem]">{p.title}</h3>
                <p className="text-[15px] text-muted">{p.body}</p>
              </li>
            ))}
          </ol>

          <figure className="reveal relative mt-5 aspect-[4/5] overflow-hidden rounded-[18px] border border-line-strong sm:aspect-[16/9] lg:aspect-[21/9]">
            <Img
              src="/images/singapore-2026/networking-floor.webp"
              alt="Delegates in conversation on the networking floor at Agentic Finance Singapore"
              fill
              sizes="(min-width: 1360px) 1280px, 100vw"
              position="50% 32%"
              className="object-cover"
            />
            <div aria-hidden className="scrim-bottom absolute inset-0" />
            <span className="absolute right-4 top-4 rounded-full border border-paper/20 bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-paper/85 backdrop-blur-sm">
              Singapore 2026
            </span>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="mono-label text-gold">On the day</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {landingFormat.map((x) => (
                  <li key={x} className="rounded-full border border-paper/20 bg-ink/60 px-3 py-1.5 text-[13px] text-paper/90 backdrop-blur-md">
                    {x}
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* 04 The twelve categories, as the draft's track cards. The questions run above them. */}
      <section id="categories" aria-labelledby="categories-title" className="pb-20 lg:pb-24">
        <div className="overflow-hidden border-y border-line bg-ink-raised py-4 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <ul aria-label="The questions behind the categories" className="flex w-max motion-safe:animate-[af-marquee_80s_linear_infinite] hover:[animation-play-state:paused]">
            {[...landingQuestions, ...landingQuestions].map((q, i) => (
              <li key={`${q}-${i}`} aria-hidden={i >= landingQuestions.length} className="flex items-center gap-6 pr-6 text-lg font-medium md:text-xl">
                <span aria-hidden className="size-1.5 flex-none rounded-full bg-gold" />
                {q}
              </li>
            ))}
          </ul>
        </div>
        <Container className="mt-16 lg:mt-20">
          <Eyebrow className="mb-5">Category ownership</Eyebrow>
          <Head
            id="categories-title"
            title={
              <>
                Where does <span className="serif-accent">your company fit?</span>
              </>
            }
            note="Twelve conversations, each with room for one company to lead it. Open a category to see who held it in Singapore."
          />
          <ul className="mt-9 grid items-start gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {categoryViews().map((c) => (
              <li key={c.id}>
                <details className={cn(card, 'group transition-colors open:border-gold/60 hover:border-gold/60')}>
                  <summary className="flex cursor-pointer list-none flex-col gap-2 rounded-[18px] p-5 sm:min-h-[188px] sm:gap-3 sm:p-7 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between">
                      <span className="display text-[13px] uppercase !tracking-[0.14em] text-gold">Category {Number(c.number)}</span>
                      <Icon name="chevron-down" size={18} className="text-subtle transition-transform duration-300 group-open:rotate-180 group-open:text-gold" />
                    </span>
                    <span className="display-tight text-[1.4rem]">{c.name}</span>
                    <span className="text-[15px] text-muted">{c.covers}</span>
                  </summary>
                  <div className="mx-5 flex flex-col gap-3 border-t border-line pb-6 pt-5 text-[15px] text-muted sm:mx-7">
                    {c.inSingapore ? (
                      <p>
                        <span className="mb-1 block text-[12px] font-bold uppercase tracking-[0.14em] text-gold">In Singapore</span>
                        {c.inSingapore}
                      </p>
                    ) : null}
                    {c.sessionList[0] ? <p className="text-[13px] text-subtle">On the Singapore agenda: {c.sessionList[0].title}</p> : null}
                    <TextLink href={partnerHref} className="min-h-11">
                      Claim {c.name}
                    </TextLink>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 05 Speakers */}
      <OutlineSpeakers event={event} />

      {/* 06 Why this city, as the draft's gold band, with the conference it runs beside */}
      <section id="why-city" aria-labelledby="why-title" className="py-20 lg:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-3xl border border-[#3a3220] bg-[linear-gradient(135deg,#14110a,#0e1526)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-4 p-7 sm:p-10">
              <Eyebrow>Why {event.city}</Eyebrow>
              <h2 id="why-title" className="display text-[clamp(1.6rem,1.2rem+1.5vw,2.4rem)]">
                {event.tagline}
              </h2>
              <p className="max-w-2xl text-muted">{event.positioning}</p>
              <div className="mt-3 border-t border-[#3a3220] pt-5">
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-gold">
                  {event.conference ?? event.context}
                  {anchorDates ? ` · ${anchorDates}` : ''}
                </p>
                <p className="mt-2 text-[15px] text-muted">
                  {event.name} is held {contextLine(event)}, produced independently by More &amp; More.
                </p>
                {event.contextUrl ? (
                  <TextLink href={event.contextUrl} className="mt-2 min-h-11">
                    Official site
                  </TextLink>
                ) : null}
              </div>
            </div>
            <div className="relative min-h-[260px]">
              <Img src={event.image.src} alt={event.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" position={event.image.position} className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      {/* 07 Partners */}
      <OutlinePartners event={event} />

      {/* 08 2027 Global Exposure */}
      <OutlineExposure event={event} />

      {/* 09 Closing */}
      <CtaBand
        eyebrow={`${event.name} · ${d.medium}`}
        title="The people in the room are the point."
        body={`Every guest is selected. Every invitation is personal.${event.attendees ? ` Up to ${event.attendees} curated attendees.` : ''}`}
        actions={
          <>
            <ApplyButton event={event} />
            <ButtonLink href={partnerHref} variant="outline" size="lg">
              Partner with us
            </ButtonLink>
            <ButtonLink href="/speakers/nominate" variant="outline" size="lg">
              Nominate a speaker
            </ButtonLink>
          </>
        }
      />

      {/* 10 FAQ, right above the footer */}
      <section id="faq" className="border-t border-line py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-[900px]">
            <SectionHeader
              eyebrow="FAQ"
              title={
                <>
                  Common <span className="serif-accent">questions</span>
                </>
              }
              stacked
            />
            <Accordion className="mt-10" defaultOpen={[faqs[0].id]} items={faqs.map((f) => ({ id: f.id, title: f.q, content: <p>{f.a}</p> }))} />
          </div>
        </Container>
        <EventJsonLd event={event} faqs={faqs} />
      </section>
    </div>
  );
}
