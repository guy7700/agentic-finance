import type { Metadata } from 'next';
import { ReportDownloadForm } from '@/components/research/ReportDownloadForm';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { IndexNav } from '@/components/ui/IndexNav';
import { Img } from '@/components/ui/Img';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { aifi100, aifiFunctions } from '@/data/aifi-100';
import { researchFiles } from '@/data/index-initiatives';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'The Agentic AI Industry Map',
  description:
    'Who does what in a financial task: 100 companies across five functions and fifteen roles, from models and context to transfers and receipts. Q4 2026 edition.',
  path: '/af100/map',
});

const FUNCTION_LINES: Record<string, string> = {
  Inform: 'Models and context',
  Coordinate: 'Tools and work queues',
  Authorize: 'Rights and safeguards',
  Decide: 'Choices and instructions',
  Settle: 'Transfers and receipts',
};

export default function IndustryMapPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Index', href: '/af100' }, { label: 'Industry Map' }]}
        eyebrow="Index · Industry Map · Q4 2026"
        title="The Agentic AI Industry Map."
        lede="Each company appears once, under its primary role in a financial task. Numbers show provisional AiFi ranks."
        footer={<IndexNav current="/af100/map" />}
      />
      <Section className="!pt-12">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-line">
            <Img
              src={researchFiles.mapImage}
              alt="The Agentic AI Industry Map: 100 companies across five functions (Inform, Coordinate, Authorize, Decide, Settle) and fifteen roles, each with its AiFi rank."
              width={1600}
              height={1336}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-8 grid gap-8 rounded-2xl border border-line bg-ink-card p-6 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <p className="text-lg font-semibold">Get the map as a PDF</p>
              <p className="mt-2 leading-relaxed text-muted">
                Free, in full resolution for print. Select any row in the PDF to open the source behind that company.
              </p>
            </div>
            <ReportDownloadForm report="The Agentic AI Industry Map, Q4 2026" file={researchFiles.map} readyTitle="Your map is ready." cta="Get the map" />
          </div>
        </Container>
      </Section>

      <Section bordered tone="raised">
        <Container>
          <SectionHeader eyebrow="The framework" title="Five functions, fifteen roles." lede="A single firm can supply several parts of a transaction. The map counts it once, under its primary role." size="md" />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {aifiFunctions.map((f, i) => (
              <div key={f.name} className="rounded-2xl border border-line bg-ink p-5">
                <span className="font-mono text-xs text-gold">0{i + 1}</span>
                <p className="mt-2 text-xl font-semibold">{f.name}</p>
                <p className="text-sm text-muted">{FUNCTION_LINES[f.name]}</p>
                <ul className="mt-4 flex flex-col gap-4">
                  {f.roles.map((role) => {
                    const companies = aifi100.filter((r) => r.role === role);
                    return (
                      <li key={role}>
                        <p className="text-sm font-semibold text-gold">
                          {role} <span className="font-mono text-xs text-muted">{companies.length}</span>
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-paper/80">{companies.map((c) => c.company).join(' · ')}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/af100/list" variant="outline">
              See the AiFi 100 ranking
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="flex flex-col gap-6 rounded-2xl border border-gold/40 bg-gold/[0.05] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="display-tight text-[clamp(1.5rem,1.2rem+1vw,2.2rem)]">Should your company be on the next map?</p>
              <p className="mt-2 max-w-xl text-muted">The roster is reconsidered every June and December. Tell us what you build and point us to the evidence.</p>
            </div>
            <ButtonLink href="/about/contact?topic=general" size="lg">
              Put a company forward
            </ButtonLink>
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
