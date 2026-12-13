import type { Metadata } from 'next';
import { IndexWaitlist } from '@/components/research/IndexWaitlist';
import { MapTeaser } from '@/components/research/MapTeaser';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/CtaBand';
import { IndexNav } from '@/components/ui/IndexNav';
import { Container, Section } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { indexRelease } from '@/data/index-initiatives';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'The Agentic AI Industry Map: join the waitlist',
  description: 'Who does what in a financial task, from models to settlement. The Agentic AI Industry Map is out 1 January 2027. Join the waitlist.',
  path: '/af100/map',
});

export default function IndustryMapPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Index', href: '/af100' }, { label: 'Industry Map' }]}
        eyebrow="Index · Industry Map"
        title="The Agentic AI Industry Map."
        lede="Who does what in a financial task, from models to settlement, with each company placed once."
        footer={<IndexNav current="/af100/map" />}
      />
      <IndexWaitlist
        item="the Agentic AI Industry Map"
        title="Be first to see the map."
        body="The first edition is out on 1 January 2027. Join the waitlist and we send you the full-resolution PDF on the day."
        facts={[
          ['100', 'companies'],
          ['15', 'roles'],
          ['5', 'functions'],
        ]}
        after={<MapTeaser release={indexRelease.date} />}
      />
      <Section bordered>
        <Container>
          <div className="flex flex-col gap-6 rounded-2xl border border-line bg-ink-card p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="display-tight text-[clamp(1.5rem,1.2rem+1vw,2.2rem)]">Should your company be on the map?</p>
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
