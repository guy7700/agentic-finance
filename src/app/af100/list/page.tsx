import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { IndexNav } from '@/components/ui/IndexNav';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { aifi100 } from '@/data/aifi-100';
import { aifiMethod, researchFiles } from '@/data/index-initiatives';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'AiFi 100: company directory and provisional rankings',
  description:
    'The AiFi 100 compares the public evidence for 100 companies across 15 roles in agentic finance, scored on readiness (MPS) and leadership (DRI). Provisional December 2026 edition.',
  path: '/af100/list',
});

/** One decimal, half up, as in the directory PDF. */
const fmt = (n: number) => (Math.round(n * 10 + 1e-9) / 10).toFixed(1);

export default function AifiListPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Index', href: '/af100' }, { label: 'AiFi 100' }]}
        eyebrow="Index · AiFi 100"
        title="AiFi 100."
        lede="Who can carry out a financial instruction, and whose technology helps others do it? The AiFi 100 compares the public evidence for 100 companies across 15 roles."
        footer={<IndexNav current="/af100/list" />}
      />

      <Section className="!pt-12">
        <Container>
          <div className="flex flex-col gap-6 rounded-2xl border border-gold/40 bg-gold/[0.05] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="mono-label text-gold">Provisional edition · 10 December 2026</p>
              <p className="mt-2 text-lg font-semibold">Every profile, score and source.</p>
              <p className="mt-1 text-muted">The directory has a page per ten companies with links to the evidence. The workbook holds all 900 ratings.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={researchFiles.directory} file download icon="download">
                Directory (PDF)
              </ButtonLink>
              <ButtonLink href={researchFiles.workbook} file download icon="download" variant="outline">
                Workbook (XLSX)
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered tone="raised">
        <Container>
          <SectionHeader
            eyebrow="The ranking"
            title="100 companies, ranked."
            lede="Scores out of 10. Readiness (MPS) counts 40% and leadership (DRI) 60%."
            size="md"
          />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead className="bg-ink-card">
                <tr className="mono-label text-paper/70">
                  <th scope="col" className="px-4 py-3 font-normal">Rank</th>
                  <th scope="col" className="px-4 py-3 font-normal">Company</th>
                  <th scope="col" className="px-4 py-3 font-normal">Role</th>
                  <th scope="col" className="hidden px-4 py-3 font-normal md:table-cell">HQ</th>
                  <th scope="col" className="px-4 py-3 text-right font-normal">AiFi</th>
                  <th scope="col" className="px-4 py-3 text-right font-normal">MPS</th>
                  <th scope="col" className="px-4 py-3 text-right font-normal">DRI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {aifi100.map((r) => (
                  <tr key={r.rank} className={r.rank <= 10 ? 'bg-gold/[0.04]' : undefined}>
                    <td className="px-4 py-3 font-mono text-gold">{String(r.rank).padStart(2, '0')}</td>
                    <td className="px-4 py-3">
                      <span className={r.rank <= 10 ? 'font-semibold' : undefined}>{r.company}</span>
                      {r.tie ? (
                        <span className="ml-2 rounded-full border border-gold/40 px-2 py-0.5 align-middle text-[10px] uppercase tracking-[0.14em] text-gold" title={`Known relationship with Agentic Finance: ${r.tie}`}>
                          AF
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-paper/80">{r.role}</td>
                    <td className="hidden px-4 py-3 text-muted md:table-cell">{r.hq}</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{fmt(r.aifi)}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-paper/80">{fmt(r.mps)}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-paper/80">{fmt(r.dri)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            AF marks a known event relationship with Agentic Finance or its producer. Those companies received no points for it. Scores reflect public
            evidence as reviewed and are provisional.
          </p>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader eyebrow="Method" title="How a rank is built." size="md" />
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {aifiMethod.map((m, i) => (
              <li key={m.title} className="rounded-2xl border border-line bg-ink-card/60 p-6">
                <span className="font-mono text-sm text-gold">0{i + 1}</span>
                <p className="mt-3 text-lg font-semibold">{m.title}</p>
                <p className="mt-2 leading-relaxed text-muted">{m.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-lg font-semibold">Independence</p>
              <p className="mt-3 leading-relaxed text-muted">
                No company submitted a score, and no institution, company or research council rates the list. Payment, speaking and sponsorship confer
                no points. Twelve companies have a known event relationship with Agentic Finance; the Q4 2026 report compares their scores with the
                rest and proposes an independent review.
              </p>
            </div>
            <div>
              <p className="text-lg font-semibold">Corrections</p>
              <p className="mt-3 leading-relaxed text-muted">
                Sources are rechecked each quarter and the roster is reconsidered every June and December. Send a dated public source for any rating
                you think is wrong.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="/about/contact?topic=general" variant="outline">
                  Send a correction
                </ButtonLink>
                <ButtonLink href="/af100/reports" variant="ghost">
                  Read the Q4 2026 report
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
