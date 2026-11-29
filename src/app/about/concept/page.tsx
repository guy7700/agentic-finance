import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { Icon } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { producerTimeline, seriesBrands } from '@/data/about';
import { programFormats } from '@/data/formats';
import { categories } from '@/data/partners';
import { strategicQuestions, topics } from '@/data/program';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Concept: our event series, their topics and questions',
  description:
    'The concept behind More & More’s event series: Agentic Finance, The Odds and Web2 to Web3, the topics each one covers, the questions its rooms take on, and how a room works.',
  path: '/about/concept',
});

const chip = 'inline-flex items-center rounded-full border border-line-strong px-3 py-1 text-[13px] text-paper/85';

/**
 * Concept (Tal, 29 Nov 2026): Event series, Program and Themes as one page. The series first, each
 * with its topics and questions (Agentic Finance's are the six questions, #questions); then all topics,
 * the industry areas and the formats, kept short.
 * /about/program and /about/themes forward here.
 */
export default function ConceptPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'About', href: '/about' }, { label: 'Concept' }]}
        eyebrow="About · Concept"
        title="The concept."
        lede="Three event series, one standard: a hand-selected room, the decisions that matter in it, and the time to do business."
      />

      <Section className="!pt-12" id="event-series">
        <Container>
          <ol className="grid gap-6 lg:grid-cols-3">
            {seriesBrands.map((b) => {
              const questions = b.id === 'agentic-finance' ? strategicQuestions.map((q) => q.question) : b.questions;
              return (
                <li key={b.id} className={`flex flex-col overflow-hidden rounded-2xl border bg-ink-card ${b.id === 'agentic-finance' ? 'border-gold/50' : 'border-line'}`}>
                  <div className="relative aspect-[16/9]">
                    <Img src={b.image.src} alt={b.image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="eyebrow">{b.focus}</p>
                    <h2 className="display-tight mt-3 text-[clamp(1.5rem,1.2rem+0.8vw,1.9rem)]">{b.name}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.summary}</p>
                    <p className="mono-label mt-6">Topics</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {b.topics.map((t) => (
                        <li key={t} className={chip}>
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="mono-label mt-6">Questions</p>
                    <ul id={b.id === 'agentic-finance' ? 'questions' : undefined} className="mt-2 flex scroll-mt-28 flex-col gap-1.5 text-[14px] leading-snug text-paper/85">
                      {questions.map((q) => (
                        <li key={q} className="flex gap-2">
                          <span aria-hidden className="text-gold">·</span>
                          {q}
                        </li>
                      ))}
                    </ul>
                    {b.href ? (
                      <div className="mt-auto pt-6">
                        <ButtonLink href={b.href} variant={b.id === 'agentic-finance' ? 'primary' : 'outline'} size="sm">
                          {b.linkLabel ?? 'Learn more'}
                        </ButtonLink>
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {producerTimeline.map((t) => (
              <li key={t.what} className={`flex flex-col gap-1.5 p-5 ${t.next ? 'bg-gold/[0.08]' : 'bg-ink'}`}>
                <span className={`font-mono text-[11px] uppercase tracking-[0.08em] ${t.next ? 'text-gold' : 'text-muted'}`}>{t.when}</span>
                <span className={`font-semibold leading-snug ${t.next ? 'text-gold' : ''}`}>{t.what}</span>
                <span className="text-sm text-muted">{t.note}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section bordered tone="raised">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div id="topics" className="scroll-mt-28">
              <p className="mono-label text-gold">{topics.length} topics</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {topics.map((t) => (
                  <li key={t.slug} id={t.slug} className={`${chip} scroll-mt-28`}>
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
            <div id="areas" className="scroll-mt-28">
              <p className="mono-label text-gold">{categories.length} industry areas</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {categories.map((c) => (
                  <li key={c.id} className={chip}>
                    {c.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered id="program">
        <Container>
          <SectionHeader eyebrow="How a room works" title="What happens at our events." size="md" />
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {programFormats.map((f) => (
              <li key={f.title} className="flex gap-4 bg-ink p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-bright">
                  <Icon name={f.icon} size={18} />
                </span>
                <span>
                  <span className="block font-semibold">{f.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{f.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
