import type { Metadata } from 'next';
import { IndexWaitlist } from '@/components/research/IndexWaitlist';
import { CtaBand } from '@/components/ui/CtaBand';
import { IndexNav } from '@/components/ui/IndexNav';
import { PageHero } from '@/components/ui/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'AiFi 100: join the waitlist',
  description:
    'The AiFi 100 ranks 100 companies in agentic finance on the public evidence of what their agents can do with money. Out 1 January 2027. Join the waitlist.',
  path: '/af100/list',
});

export default function AifiListPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Index', href: '/af100' }, { label: 'AiFi 100' }]}
        eyebrow="Index · AiFi 100"
        title="AiFi 100."
        lede="100 companies in agentic finance, ranked on the public evidence of what their agents can do with money."
        footer={<IndexNav current="/af100/list" />}
      />
      <IndexWaitlist
        item="the AiFi 100"
        title="Be first to see the ranking."
        body="The first edition is out on 1 January 2027. Join the waitlist and we send it to you on the day, with the full directory."
        facts={[
          ['100', 'companies'],
          ['15', 'roles'],
          ['5', 'functions'],
        ]}
      />
      <CtaBand />
    </>
  );
}
