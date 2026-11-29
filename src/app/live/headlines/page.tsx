import type { Metadata } from 'next';
import { HeadlinesBrowser } from '@/components/live/HeadlinesBrowser';
import { LiveNav } from '@/components/live/LiveNav';
import { Container, Section } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { activeHeadlineSources, headlineSources, headlineTopicTabs, headlines } from '@/lib/headlines';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Headlines: crypto, AI and agentic finance',
  description:
    'The latest crypto, AI and agentic finance headlines from CoinDesk, Cointelegraph, Decrypt, The Block, TechCrunch and more, updated daily, each linking to its publisher.',
  path: '/live/headlines',
});

/**
 * Headlines from public RSS feeds (Guy, 29 Nov 2026), refreshed with every build and the daily
 * scheduled deploy. Feeds are listed in src/data/headline-feeds.mjs.
 */
export default function HeadlinesPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Live', href: '/live' }, { label: 'Headlines' }]}
        eyebrow="Live · Headlines"
        title="Headlines."
        lede="The latest on crypto, AI and agentic finance from the publishers covering it, updated every day. Each headline opens the original article."
        footer={<LiveNav current="headlines" />}
      />
      <Section className="!pt-12">
        <Container>
          <HeadlinesBrowser items={headlines.items} sources={headlineSources} topics={headlineTopicTabs} updatedAt={headlines.updatedAt} />
          <div className="mt-10 rounded-2xl border border-line bg-ink-card/60 p-6 text-sm leading-relaxed text-muted">
            <p>Headlines via each publisher’s RSS feed; all rights belong to the original publishers.</p>
            <p className="mt-2">
              Sources:{' '}
              {activeHeadlineSources.map((s, i) => (
                <span key={s.id}>
                  {i ? ', ' : ''}
                  <a href={s.site} target="_blank" rel="noopener noreferrer" className="text-paper/85 hover:text-gold">
                    {s.name}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
