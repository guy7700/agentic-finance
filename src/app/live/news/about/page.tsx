import type { Metadata } from 'next';
import { CategoryNav } from '@/components/news/PostGrid';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Layout';
import { PageHero } from '@/components/ui/PageHero';
import { contacts } from '@/config/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About the Agentic Finance News Desk',
  description:
    'How the Agentic Finance News Desk chooses and summarises the news on AI agents in finance: our own words, why each story matters, and a link to the source.',
  path: '/live/news/about',
});

const h2 = 'text-2xl font-medium tracking-[-0.01em]';
const body = 'mt-4 text-[17px] leading-[1.75] text-paper/85';

/** "About the Agentic Finance News Desk" (Tomer's SEO brief): how stories are chosen and summarised. The byline links here. */
export default function NewsDeskPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'News', href: '/live/news' }, { label: 'About the News Desk' }]}
        eyebrow="News · About"
        title="About the Agentic Finance News Desk"
        lede="Short summaries of the news on AI agents in finance, each with a link to the original reporting."
      />
      <Section className="!pt-14 sm:!pt-16">
        <Container>
          <div className="max-w-[760px]">
            <h2 className={h2}>What we cover</h2>
            <p className={body}>
              AI agents in finance: payments and commerce, regulation and policy, banking, identity and trust, and markets and trading.
            </p>
            <div className="mt-6">
              <CategoryNav />
            </div>

            <h2 className={`${h2} mt-12`}>How stories are chosen</h2>
            <p className={body}>
              Each day&apos;s news on AI agents in finance is scored for relevance. The top one to three stories are published, the lead story first. A
              story already on the site is not published again, and on a day with nothing to report, nothing is published.
            </p>

            <h2 className={`${h2} mt-12`}>How they are written</h2>
            <p className={body}>
              Every article is a summary in our own words; sentences are never copied from the source. Each one gives the key takeaways, what
              happened and why it matters, and names the original publisher at the top, with a link to its report.
            </p>
            <p className={body}>
              Pictures are the publisher&apos;s own image for the story, credited to them and loaded from their site, or our News Desk
              artwork when the publisher has no picture we can show.
            </p>

            <h2 className={`${h2} mt-12`}>Questions and corrections</h2>
            <p className={body}>
              Write to{' '}
              <a href={`mailto:${contacts.general}`} className="font-semibold text-gold underline decoration-gold/50 underline-offset-4 hover:text-gold-bright">
                {contacts.general}
              </a>
              .
            </p>

            <div className="mt-12">
              <ButtonLink href="/live/news" variant="outline" icon="arrow-right">
                Read the latest news
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
