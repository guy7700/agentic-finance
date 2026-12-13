import type { Metadata } from 'next';
import { IndexWaitlist } from '@/components/research/IndexWaitlist';
import { IndexNav } from '@/components/ui/IndexNav';
import { Img } from '@/components/ui/Img';
import { PageHero } from '@/components/ui/PageHero';
import { reportCover } from '@/data/index-initiatives';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'The State of Agentic Finance, Q4 2026: join the waitlist',
  description:
    'Delegated payments, treasury risk and the economics of autonomous execution. The State of Agentic Finance, Q4 2026, is out 1 January 2027. Join the waitlist.',
  path: '/af100/reports',
});

export default function QuarterlyReportsPage() {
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
      <IndexWaitlist
        item="The State of Agentic Finance, Q4 2026"
        title="The State of Agentic Finance, Q4 2026."
        body="Delegated payments, treasury risk and the economics of autonomous execution. Join the waitlist and we send you the report on 1 January 2027."
        visual={
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-line shadow-[0_30px_80px_rgb(0_0_0/0.45)] lg:mx-0">
            <Img src={reportCover} alt="Cover of The State of Agentic Finance, Q4 2026" width={640} height={850} sizes="320px" className="h-auto w-full" />
          </div>
        }
      />
    </>
  );
}
