import { Montserrat } from 'next/font/google';
import { openPredictions, sectors, sportsAudience, sportsFaqs, sportsPlan, sportsSessionId, sportsSpeakerSlugs, sportsStripLogos, whyStats } from '@/data/sportsfi';
import { contextDates, eventDate, type Upcoming2027 } from '@/data/upcoming-2027';
import { cn } from '@/lib/cn';
import { getSession, getSpeaker } from '@/lib/content';
import { CountdownBoxes } from '../editions/CountdownBoxes';
import { EventJsonLd } from '../editions/EventJsonLd';
import { card, Head, logos, OutlineExposure, OutlinePartners, OutlineSpeakers, partnerHref } from '../editions/outline-parts';
import { ApplyButton } from '../events/ApplyButton';
import { YouTubeBackground } from '../media/YouTubeBackground';
import { YouTubeEmbed } from '../media/YouTubeEmbed';
import { LogoMarqueeRows } from '../partners/LogoWall';
import { Accordion } from '../ui/Accordion';
import { ButtonLink, TextLink } from '../ui/Button';
import { CtaBand } from '../ui/CtaBand';
import { Img } from '../ui/Img';
import { Container, Eyebrow, SectionHeader } from '../ui/Layout';
import { withPolymarketFavourites } from '@/lib/polymarket-favourites';
import { PredictionStrip } from './PredictionStrip';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-montserrat', display: 'swap' });

const PAGE_NAV = [
  { href: '#about', label: 'Concept' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#speakers', label: 'Speakers' },
  { href: '#why-sports-finance', label: 'Why sports finance' },
  { href: '#partners', label: 'Partners' },
  { href: '#faq', label: 'FAQ' },
];

/**
 * The Odds Miami: SportsFi, the one Miami site (Tal, 16 Dec 2026). His order: the hero with the
 * prediction markets at its foot, the concept with its themes and audience, the logos, the
 * speakers, then why sports finance. The rest is what every 2027 page carries.
 */
export async function SportsFiPage({ event }: { event: Upcoming2027 }) {
  const open = openPredictions();
  const withOdds = await withPolymarketFavourites(open.withOdds);
  const linked = open.linked;
  const d = eventDate(event);
  const faqs = sportsFaqs(event);
  const session = getSession(sportsSessionId);
  const panel = session?.speakers.map((s) => getSpeaker(s)).filter((s) => s !== undefined) ?? [];
  const facts = [
    { label: 'Date', value: d.long },
    { label: 'Time', value: d.time },
    { label: 'City', value: event.city },
    { label: 'Week', value: 'Race weekend, then Consensus' },
    { label: 'Access', value: 'Invitation only. No tickets' },
  ];

  return (
    <div className={cn(montserrat.variable, 'theme-outline theme-sportsfi')}>
      {/* 01 Hero: the Consensus Miami film over the skyline photo, then the open predictions at its foot */}
      <header id="hero" className="relative isolate overflow-hidden">
        <div className="relative isolate">
          <div aria-hidden className="absolute inset-0 -z-10">
            <Img src="/images/miami/miami-skyline-night.webp" alt="" fill preload sizes="100vw" position="50% 60%" className="object-cover opacity-70" />
            {event.heroYouTube ? (
              <div className="absolute inset-0 opacity-55">
                <YouTubeBackground id={event.heroYouTube.id} title={event.heroYouTube.title} className="absolute inset-0 bg-ink" />
              </div>
            ) : null}
            <div className="scrim-hero absolute inset-0" />
          </div>

        <Container className="pb-16 pt-[calc(var(--header-h)+16px)] lg:min-h-[min(92svh,880px)] lg:pb-20">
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

          <div className="mt-8 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
            <div className="flex flex-col items-start gap-6">
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold">Miami race week · {d.long}</p>
              <h1 className="display">
                <Img src="/brand/the-odds-logo.png" alt="The Odds" width={1277} height={533} preload className="h-auto w-[min(100%,24rem)]" />{' '}
                <span className="mt-7 block text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)] leading-[1] tracking-[-0.02em]">
                  Miami: <span className="text-gold">SportsFi</span>
                </span>
              </h1>
              <p className="lede max-w-xl">{event.subtitle} One afternoon in Miami, the day before Consensus opens.</p>
              <div className="flex flex-wrap gap-3.5">
                <ApplyButton event={event} />
                <ButtonLink href={partnerHref} variant="outline" size="lg">
                  Partner with us
                </ButtonLink>
              </div>
            </div>

            <aside id="join" aria-labelledby="join-title" className="flex w-full flex-col gap-4">
              <div className={cn(card, 'bg-ink-card/85 p-5 backdrop-blur-md sm:p-7')}>
                <h2 id="join-title" className="display text-[1.15rem]">
                  Starts in
                </h2>
                <CountdownBoxes startsAt={event.startsAt} className="mt-5" />
              </div>
              <div className={cn(card, 'bg-ink-card/85 px-5 py-2 backdrop-blur-md sm:px-7')}>
                <dl className="divide-y divide-line">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-baseline justify-between gap-5 py-3">
                      <dt className="text-[13px] uppercase tracking-[0.12em] text-subtle">{f.label}</dt>
                      <dd className="text-right font-medium">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-line py-3 text-[13px] text-subtle">Every request is reviewed.</p>
              </div>
            </aside>
          </div>
        </Container>

        </div>

        <div className="border-t border-line bg-ink py-12 lg:py-14">
          <PredictionStrip withOdds={withOdds} linked={linked} />
        </div>
      </header>

      {/* 02 The concept, with the audience beside it and the six sectors under it */}
      <section id="about" aria-labelledby="about-title">
        <div className="relative isolate overflow-hidden border-y border-line">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute inset-x-0 bottom-0 h-[420px] lg:h-full">
              <Img src="/images/miami/race-car-rear.webp" alt="" fill sizes="100vw" position="70% 72%" className="object-cover" />
            </div>
            <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/75 to-ink/10 lg:block" />
            <div className="absolute inset-x-0 bottom-0 h-[421px] bg-gradient-to-b from-ink via-ink/20 to-transparent lg:hidden" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
          </div>
          <Container className="pb-[330px] pt-20 lg:py-36">
            <Eyebrow>The concept</Eyebrow>
            <h2 id="about-title" className="display mt-5 max-w-2xl text-[clamp(2.1rem,1.5rem+2.4vw,3.4rem)]">
              One afternoon. Every layer of <span className="text-gold">sports finance.</span>
            </h2>
            <p className="lede mt-6 max-w-xl text-paper">
              Sport is turning into a financial asset class. Fans trade outcomes, clubs tokenize rights, leagues price media deals like capital markets, and AI agents
              are starting to trade all of it. SportsFi puts the people building and regulating that world in one room.
            </p>
          </Container>
        </div>
        <Container className="pt-14 lg:pt-16">
          <h3 className="display text-[length:var(--text-display-sm)]">Who is in the room</h3>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {sportsAudience.map((x) => (
              <li key={x} className="border-t border-gold/50 py-4 font-medium">
                {x}
              </li>
            ))}
          </ul>

          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {sportsPlan(event).map((p) => (
              <li key={p.title} className={cn(card, 'reveal flex flex-col overflow-hidden')}>
                <div className="relative aspect-[16/9]">
                  <Img src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" position={p.image.position} className="object-cover" />
                </div>
                <div className="flex flex-col gap-2.5 p-6 sm:p-7">
                  <span className="text-[14px] font-bold tabular-nums text-gold">{p.when}</span>
                  <h3 className="display-tight text-[1.35rem]">{p.title}</h3>
                  <p className="text-[15px] text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="sectors" aria-labelledby="sectors-title" className="pb-20 pt-16 lg:pb-24 lg:pt-20">
        <Container>
          <Head id="sectors-title" title="Six sectors" note="Each sector has its own conversations, and room for a company to lead it." />
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {sectors.map((s, i) => (
              <li key={s.name} className={cn(card, 'reveal flex flex-col overflow-hidden')}>
                <div className="relative aspect-[16/9]">
                  <Img
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    position={s.image.position}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2.5 p-6 sm:p-7">
                  <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-gold">Sector {i + 1}</span>
                  <h3 className="display-tight text-[1.3rem]">{s.name}</h3>
                  <p className="text-[15px] text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 03 Logos */}
      <section aria-labelledby="logos-title" className="border-y border-line bg-ink-raised py-8">
        <Container wide>
          <h2 id="logos-title" className="mb-6 text-center text-[14px] font-medium text-subtle">
            Companies at The Odds and our other conferences
          </h2>
          <LogoMarqueeRows items={logos(sportsStripLogos)} />
        </Container>
      </section>

      {/* 04 Speakers */}
      <OutlineSpeakers event={event} pastSlugs={sportsSpeakerSlugs} />

      {/* 05 Why sports finance: three sourced figures, and our own sports panel */}
      <section id="why-sports-finance" aria-labelledby="why-sports-title" className="relative isolate overflow-hidden py-20 lg:py-28">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[760px] max-lg:h-[900px]">
          <Img src="/images/miami/race-light-trails.webp" alt="" fill sizes="100vw" position="50% 40%" className="object-cover" />
          <div className="absolute inset-x-0 -bottom-px top-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink to-95%" />
        </div>
        <Container>
          <h2 id="why-sports-title" className="display max-w-4xl text-[clamp(2.1rem,1.5rem+2.4vw,3.4rem)]">
            Why <span className="text-gold">sports finance</span>
          </h2>
          <p className="lede mt-6 max-w-2xl">
            Sport already trades like a market. The money, the leagues and the rules are moving at the same time, and the people behind each rarely sit in one room.
          </p>
          <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line-strong">
            {whyStats.map((s) => (
              <li key={s.figure} className="flex flex-col md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="display text-[clamp(3rem,2.3rem+2.6vw,4.5rem)] !leading-none text-gold">{s.figure}</span>
                <p className="mt-4 text-[17px]">{s.body}</p>
                <TextLink href={s.href} className="mt-auto min-h-11 pt-3">
                  {s.source}
                </TextLink>
              </li>
            ))}
          </ul>
          {session?.youtubeId ? (
            <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
              <YouTubeEmbed id={session.youtubeId} poster="/images/singapore-2026/the-odds-welcome.webp" title={session.title} />
              <div>
                <h3 className="display text-[length:var(--text-display-sm)]">Our sports panel on The Odds stage in Singapore</h3>
                <p className="mt-4 text-muted">{session.summary} This is where the Miami conversation starts.</p>
                <ul className="mt-5 flex flex-col gap-1.5 text-[15px]">
                  {panel.map((s) => (
                    <li key={s.slug}>
                      <span className="font-bold">{s.name}</span>, <span className="text-subtle">{s.organization}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 06 Why Miami, and the racing we have already put in a room */}
      <section id="why-city" aria-labelledby="why-title" className="pb-20 lg:pb-24">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-line-strong bg-ink-card">
            <div className="grid lg:grid-cols-2">
              <div className="flex flex-col gap-4 p-7 sm:p-10">
                <h2 id="why-title" className="display text-[clamp(1.8rem,1.3rem+1.8vw,2.7rem)]">
                  {event.tagline}
                </h2>
                <p className="max-w-2xl text-muted">{event.positioning}</p>
                <p className="mt-2 text-[13px] text-subtle">
                  Consensus Miami runs {contextDates(event)}. {event.name} is produced independently by More &amp; More and is not affiliated with any racing series.
                </p>
              </div>
              <figure className="relative min-h-[320px]">
                <Img
                  src="/images/singapore-2026/etoro-f1-simulator.webp"
                  alt="A guest driving eToro’s F1 simulator at our Singapore summit"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  position="50% 40%"
                  className="object-cover"
                />
                <div aria-hidden className="scrim-bottom absolute inset-x-0 bottom-0 h-1/3" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[14px] sm:p-6">eToro’s F1 simulator at our Singapore summit, October 2026</figcaption>
              </figure>
            </div>
            <ol className="grid border-t border-line-strong sm:grid-cols-3">
              {[
                { day: 'Sunday 2 May', what: 'Miami Grand Prix', src: '/images/miami/miami-track-car.webp', position: '50% 62%' },
                { day: 'Monday 3 May', what: event.name, src: '/images/miami/miami-skyline-night.webp', position: '40% 60%', ours: true },
                { day: 'Tuesday 4 May', what: 'Consensus Miami opens', src: '/images/miami/miami-south-beach.webp', position: '50% 40%' },
              ].map((x) => (
                <li key={x.day} className="relative isolate flex min-h-[220px] flex-col justify-end p-6 sm:min-h-[280px] sm:border-l sm:border-line-strong sm:first:border-l-0">
                  <Img src={x.src} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" position={x.position} className="-z-20 object-cover" />
                  <span aria-hidden className="scrim-bottom absolute inset-0 -z-10" />
                  <span className="text-[14px] font-bold tabular-nums text-gold">{x.day}</span>
                  <span className={cn('mt-1 text-lg leading-snug', x.ours ? 'font-bold' : 'font-medium')}>{x.what}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 07 Partners, 08 2027 Global Exposure */}
      <OutlinePartners event={event} />
      <OutlineExposure event={event} />

      {/* 09 Closing */}
      <CtaBand
        eyebrow={`${event.name} · ${d.medium}`}
        title="Take your place in the room."
        image={{ src: '/images/miami/miami-palms-dusk.webp', position: '50% 70%' }}
        body="Every guest is selected. Every invitation is personal."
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
            <SectionHeader eyebrow="FAQ" title="Common questions" stacked />
            <Accordion className="mt-10" defaultOpen={[faqs[0].id]} items={faqs.map((f) => ({ id: f.id, title: f.q, content: <p>{f.a}</p> }))} />
          </div>
        </Container>
        <EventJsonLd event={event} faqs={faqs} />
      </section>
    </div>
  );
}
