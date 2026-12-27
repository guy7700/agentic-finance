import { Instrument_Serif } from 'next/font/google';
import Link from 'next/link';
import { primaryActions } from '@/config/site';
import { getEdition } from '@/data/editions';
import { contextLine, eventDate, nextEdition2027 } from '@/data/upcoming-2027';
import { HERO_NEWS_FRESH_MS, formatPostDate, getHeroNews, postTime, postImage } from '@/lib/daily';
import { ApplyButton } from '../events/ApplyButton';
import { AmbientVideo } from '../media/VideoPlayer';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { Container } from '../ui/Layout';
import { PostPhoto } from '../blog/PostPhoto';
import { SourceLine } from '../news/SourceLine';
import { FreshOnly } from './FreshOnly';

// The headline face on wide screens (Guy, 20 Dec 2026): Instrument Serif, a tall editorial serif, with
// "Meets" in its italic. Free (SIL Open Font License), self-hosted by next/font, swapped in.
const heroFont = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-hero', display: 'swap' });

/** Darkens the top and the text side, then fades fully into --color-ink so the hero runs into the next section with no seam. */
const SCRIM = [
  'linear-gradient(to bottom, rgb(10 20 40 / 0.75) 0%, rgb(10 20 40 / 0.35) 30%, rgb(10 20 40 / 0.55) 70%, rgb(10 20 40 / 1) 100%)',
  'linear-gradient(to right, rgb(10 20 40 / 0.85) 0%, rgb(10 20 40 / 0.35) 60%, rgb(10 20 40 / 0.2) 100%)',
].join(', ');

/**
 * The hero (Tal's review, 26 Nov 2026): a short headline, the next event as a card beside it, and
 * the latest Wire story as an editorial feature underneath (shown while it is under 7 days old).
 *
 * The Singapore film runs behind, silent, on every screen. Wide screens (Tal, 20 Dec 2026): the mark
 * beside "Agentic Finance", the headline set large with "Meets" in gold, and a smaller next-event
 * card. Below 1024px the text and card are as before.
 */
export function HomeHero() {
  const next = nextEdition2027();
  const d = eventDate(next);
  const card = next.cardImage ?? next.image;
  const film = getEdition('singapore-2026')?.heroVideo;
  // The latest story while it is under 7 days old (checked at build time, and again in the browser by FreshOnly).
  const [fresh] = getHeroNews();
  const heroImg = fresh ? postImage(fresh) : null;

  return (
    <section aria-labelledby="hero-title" className={`${heroFont.variable} relative isolate overflow-hidden`}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink">
        {film ? <AmbientVideo src={film.src} allScreens className="absolute inset-0 h-full w-full object-cover opacity-35" /> : null}
        <div className="absolute inset-0" style={{ background: SCRIM }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_25%,rgb(209_182_121/0.12),transparent_70%)]" />
      </div>

      <Container wide className="pb-12 pt-[calc(var(--header-h)+40px)] sm:pb-14 lg:flex lg:min-h-[min(86svh,760px)] lg:flex-col lg:justify-center lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center lg:gap-16">
          <div className="max-w-[760px]">
            <h1
              id="hero-title"
              className="display-hero text-[clamp(2.6rem,1.6rem+3.4vw,4.75rem)] [text-shadow:0_2px_18px_rgb(0_0_0/0.6)] lg:flex lg:items-center lg:gap-3.5 lg:text-[15px] lg:font-semibold lg:uppercase lg:leading-none lg:tracking-[0.3em] lg:text-paper lg:[text-shadow:none]"
            >
              <Img src="/brand/agentic-finance-mark.svg" alt="" width={82} height={64} preload className="hidden h-8 w-auto lg:block" />
              Agentic Finance
            </h1>
            <p className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-medium leading-tight text-gold-bright [text-shadow:0_2px_14px_rgb(0_0_0/0.6)] lg:mt-7 lg:font-[family-name:var(--font-hero)] lg:text-[clamp(3.5rem,6.4vw,6.75rem)] lg:[text-wrap:wrap] lg:font-normal lg:leading-[0.95] lg:tracking-[-0.02em] lg:text-paper lg:[text-shadow:0_2px_24px_rgb(0_0_0/0.55)]">
              The Future of Finance{' '}
              <span className="lg:block">
                <span className="lg:bg-gradient-to-r lg:from-gold-bright lg:via-gold lg:to-gold-deep lg:bg-clip-text lg:pr-[0.08em] lg:italic lg:text-transparent">Meets</span> AI
              </span>
            </p>
            <p className="mt-3 max-w-xl text-lg font-light leading-relaxed text-paper/85 sm:text-xl [text-shadow:0_1px_10px_rgb(0_0_0/0.6)] lg:mt-6">
              The platform to implement AI Technologies in Traditional Finance
            </p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
              <ApplyButton event={next}>{`Apply to attend ${next.city}`}</ApplyButton>
              <ButtonLink href={primaryActions.partner.href} variant="outline" size="lg">
                {primaryActions.partner.label}
              </ButtonLink>
            </div>
          </div>

          {/* The next event: prominent, with its photo, date, place and attendance */}
          <article aria-labelledby="hero-next" className="edge-gold relative isolate overflow-hidden rounded-2xl border border-gold/60 bg-ink-card/80 shadow-2xl backdrop-blur-md">
            <div className="relative aspect-[16/9] lg:aspect-[2/1]">
              <Img src={card.src} alt={card.alt} fill preload sizes="(min-width: 1024px) 420px, 440px" position={card.position} className="object-cover" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/10 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-ink shadow-lg lg:left-3.5 lg:top-3.5 lg:px-2.5 lg:py-1 lg:text-[11px]">
                <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-ink" />
                Next event
              </span>
            </div>
            <div className="p-5 sm:p-6 lg:p-5">
              <h2 id="hero-next" className="text-2xl font-semibold leading-tight lg:text-xl">
                <Link href={next.path} className="hover:text-gold">
                  {next.name}
                </Link>
              </h2>
              <ul className="mt-4 flex flex-col gap-2 text-[15px] text-paper/90 lg:mt-3 lg:gap-1.5 lg:text-sm">
                <li className="flex items-center gap-2.5">
                  <Icon name="calendar" size={16} className="shrink-0 text-gold" />
                  {d.long} · {d.time}
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="pin" size={16} className="shrink-0 text-gold" />
                  {next.venue?.name ?? next.city}, {contextLine(next)}
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="users" size={16} className="shrink-0 text-gold" />
                  {next.attendees ? `Up to ${next.attendees} curated attendees · ` : ''}Invitation only
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2 lg:mt-4">
                <ApplyButton event={next} size="md" />
                <ButtonLink href={next.path} variant="outline" size="md">
                  Event details
                </ButtonLink>
              </div>
            </div>
          </article>
        </div>

        {/* The featured story, from the Agentic Finance Wire: an editorial feature, not a blog card */}
        {fresh ? (
          <FreshOnly publishedAt={new Date(postTime(fresh)).toISOString()} maxAgeMs={HERO_NEWS_FRESH_MS}>
            <article
              aria-labelledby="hero-story"
              className="group relative mt-10 grid overflow-hidden rounded-2xl border border-line-strong bg-ink-deep/80 backdrop-blur-md transition-colors duration-300 hover:border-gold/60 sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)]"
            >
              {/* Tal, 29 Nov 2026: a picture here. The publisher's image (credited) when there is one, else the News Desk artwork. */}
              <span className="relative block min-h-40 overflow-hidden sm:min-h-0">
                <PostPhoto
                  img={heroImg!}
                  credit="top-left"
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 200px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/10 to-transparent" />
                <span className="absolute bottom-3 left-4 font-serif text-[15px] italic text-paper">
                  <time dateTime={fresh.date}>{formatPostDate(fresh)}</time>
                </span>
              </span>
              <div className="p-5 sm:p-6">
                <Link
                  id="hero-story"
                  href={`/live/news/${fresh.slug}`}
                  className="display-tight block text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] transition-colors after:absolute after:inset-0 group-hover:text-gold"
                >
                  {fresh.title}
                </Link>
                <SourceLine post={fresh} className="mt-2" />
                <span className="mt-2 line-clamp-2 block text-[15px] leading-relaxed text-muted">{fresh.whyItMatters}</span>
              </div>
            </article>
          </FreshOnly>
        ) : null}
      </Container>
    </section>
  );
}
