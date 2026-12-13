import type { Metadata } from 'next';
import { NewsletterForm } from '@/components/live/NewsletterForm';
import { ReportDownloadForm } from '@/components/research/ReportDownloadForm';
import { IndexNav } from '@/components/ui/IndexNav';
import { Img } from '@/components/ui/Img';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { quarterlyReports, reportContents, researchFiles } from '@/data/index-initiatives';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Quarterly Reports: The State of Agentic Finance, Q4 2026',
  description:
    'The State of Agentic Finance, Q4 2026: delegated payments, treasury risk and the economics of autonomous execution, with the provisional AiFi 100.',
  path: '/af100/reports',
});

export default function QuarterlyReportsPage() {
  const latest = quarterlyReports[0];
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Index', href: '/af100' }, { label: 'Quarterly Reports' }]}
        eyebrow="Index · Quarterly Reports"
        title="The state of agentic finance, every quarter."
        lede="Original research on what AI agents can do with money, and what it is worth."
        footer={<IndexNav current="/af100/reports" />}
      />
      <Section className="!pt-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-line shadow-[0_30px_80px_rgb(0_0_0/0.45)] lg:max-w-none">
              <Img src={researchFiles.reportCover} alt={`Cover of ${latest.title}, ${latest.quarter}`} width={640} height={850} sizes="(min-width: 1024px) 420px, 90vw" className="h-auto w-full" />
            </div>
            <div>
              <p className="mono-label text-gold">
                {latest.quarter} · {latest.date}
              </p>
              <h2 className="display-tight mt-3 text-[clamp(1.8rem,1.4rem+1.6vw,2.8rem)]">{latest.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">{latest.summary}</p>
              <div className="mt-8 rounded-2xl border border-line bg-ink-card p-6 sm:p-8">
                <p className="text-lg font-semibold">Get the full report</p>
                <p className="mt-1 mb-5 text-muted">Free. Tell us who you are and the PDF is yours.</p>
                <ReportDownloadForm report={`${latest.title}, ${latest.quarter}`} file={researchFiles.report} />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered tone="raised">
        <Container>
          <SectionHeader eyebrow="Inside the Q4 2026 report" title="Six sections and a numbered source register." size="md" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {reportContents.map((x, i) => (
              <li key={x.title} className="rounded-2xl border border-line bg-ink-card/60 p-6">
                <span className="font-mono text-sm text-gold">0{i + 1}</span>
                <p className="mt-2 text-lg font-semibold">{x.title}</p>
                <p className="mt-2 leading-relaxed text-muted">{x.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 rounded-2xl border border-gold/40 bg-gold/[0.05] p-6 sm:p-8">
            <p className="text-lg font-semibold">Receive each report as it is published, with the monthly newsletter.</p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
