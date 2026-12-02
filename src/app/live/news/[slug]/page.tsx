import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NewsletterForm } from '@/components/live/NewsletterForm';
import { ArticleFigure } from '@/components/news/ArticleFigure';
import { ArticleToc, type TocItem } from '@/components/news/ArticleToc';
import { DeskCard } from '@/components/news/DeskCard';
import { ShareButtons } from '@/components/news/ShareButtons';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { JsonLd } from '@/components/ui/JsonLd';
import { Container, Section } from '@/components/ui/Layout';
import { externalLinks, primaryActions, site, social } from '@/config/site';
import { nextEvent } from '@/data/events';
import { tagLabel } from '@/data/news-taxonomy';
import {
  formatPostDateShort,
  getPost,
  getPosts,
  latestPosts,
  moreFromDesk,
  postCategory,
  postDescription,
  postImage,
  postPublishedIso,
  postTitleTag,
  readMinutes,
} from '@/lib/daily';
import { getOgCard } from '@/lib/og/cards';
import { absoluteUrl } from '@/lib/paths';
import { ogImage, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getPosts().map((p) => ({ slug: p.slug }));
  // A static export needs at least one path; this one renders a 404 until the first post is published.
  return slugs.length ? slugs : [{ slug: 'first-post' }];
}

export async function generateMetadata({ params }: PageProps<'/live/news/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const published = postPublishedIso(p);
  return pageMetadata({
    title: postTitleTag(p),
    exactTitle: true,
    description: postDescription(p),
    path: `/live/news/${p.slug}`,
    article: { publishedTime: published, modifiedTime: published, section: postCategory(p).label, tags: p.tags.map(tagLabel) },
  });
}

/** Headings inside the article clear the fixed header when reached from "In this article". */
const anchor = 'scroll-mt-[calc(var(--header-h)+28px)]';
const h2 = `${anchor} mt-12 text-2xl font-medium tracking-[-0.01em]`;
const body = 'mt-4 text-[17px] leading-[1.75] text-paper/85';
const sidebarTitle = 'border-b border-line pb-3 text-lg font-medium';

/** The article template (Tomer, 2 Dec 2026) with the SEO brief's headings, ids, meta tags and structured data. */
export default async function PostPage({ params }: PageProps<'/live/news/[slug]'>) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const category = postCategory(p);
  const categoryHref = `/live/news/category/${category.slug}`;
  const img = postImage(p);
  const url = absoluteUrl(`/live/news/${p.slug}`);
  const published = postPublishedIso(p);
  const minutes = readMinutes(p);
  const more = moreFromDesk(p, 4);
  const latest = latestPosts(p, 5);
  // Agentic Finance's own accounts, in the template's order: X, LinkedIn, then its YouTube video (Guy, 2 Dec 2026).
  const tile = 'flex size-11 items-center justify-center rounded-lg transition-opacity hover:opacity-85';
  const followUs: { label: string; href: string; icon: IconName; className: string }[] = [
    ...social
      .filter((s) => s.short === 'X')
      .map((s) => ({ label: s.label, href: s.href, icon: 'x' as const, className: `${tile} border border-line-strong bg-black text-white` })),
    ...social
      .filter((s) => s.short === 'LinkedIn')
      .map((s) => ({ label: s.label, href: s.href, icon: 'linkedin' as const, className: `${tile} bg-[#0a66c2] text-white` })),
    { label: 'Agentic Finance on YouTube', href: externalLinks.agenticFinanceYouTube, icon: 'youtube', className: `${tile} bg-white text-[#ff0000]` },
  ];
  const card = getOgCard(`/live/news/${p.slug}`);

  const toc: TocItem[] = [
    ...(p.keyTakeaways?.length ? [{ id: 'key-takeaways', label: 'Key takeaways' }] : []),
    { id: 'what-happened', label: 'What happened' },
    { id: 'why-it-matters', label: 'Why it matters' },
    ...(p.whatsNext ? [{ id: 'whats-next', label: "What's next" }] : []),
    { id: 'source', label: 'Original source' },
    { id: 'newsletter', label: 'Get the newsletter' },
  ];

  const sourceLink = (children: ReactNode, className: string) => (
    <a href={p.sourceUrl} target="_blank" rel="noopener" className={className}>
      {children}
      <Icon name="arrow-up-right" size={13} className="ml-0.5 inline-block align-[-1px]" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );

  return (
    <>
      <div className="pb-16 pt-[calc(var(--header-h)+32px)] sm:pb-20">
        <Container>
          <Breadcrumbs
            structuredData={false}
            items={[
              { label: 'News', href: '/live/news' },
              { label: category.label, href: categoryHref },
            ]}
          />

          <div className="mt-8 grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 max-w-[760px]">
              <article>
                <header>
                  <Link
                    href={categoryHref}
                    className="inline-flex rounded bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-bright"
                  >
                    {category.label}
                  </Link>
                  <h1 className="mt-5 text-balance text-[clamp(2rem,1.45rem+2.1vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em]">{p.title}</h1>
                  {p.dek ? <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{p.dek}</p> : null}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-y border-line py-4">
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-ink-raised text-xs font-semibold text-gold-bright">
                        AF
                      </span>
                      <div className="text-[13px] leading-relaxed">
                        <p className="text-paper/90">
                          By{' '}
                          <Link href="/live/news/about" className="font-semibold text-gold-bright underline decoration-gold/40 underline-offset-[3px] transition-colors hover:text-paper">
                            Agentic Finance News Desk
                          </Link>
                        </p>
                        <p className="text-muted">
                          <time dateTime={published}>
                            {formatPostDateShort(p)}
                            {p.time ? `, ${p.time} UTC` : ''}
                          </time>{' '}
                          · {minutes} min read · Source: {sourceLink(p.sourceName, 'text-gold-bright underline decoration-gold/40 underline-offset-[3px] transition-colors hover:text-paper')}
                        </p>
                      </div>
                    </div>
                    <ShareButtons url={url} title={p.title} />
                  </div>
                </header>

                <div className="mt-8">
                  <ArticleFigure img={img} />
                </div>

                {p.keyTakeaways?.length ? (
                  <section aria-labelledby="key-takeaways" className="mt-10 rounded-2xl border border-line bg-ink-raised p-6 sm:p-7">
                    <h2 id="key-takeaways" className={`eyebrow ${anchor}`}>
                      Key takeaways
                    </h2>
                    <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 text-[16px] leading-relaxed text-paper/90 marker:text-gold">
                      {p.keyTakeaways.map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}

                <h2 id="what-happened" className={h2}>
                  What happened
                </h2>
                <p className={body}>{p.summary}</p>

                <h2 id="why-it-matters" className={h2}>
                  Why it matters
                </h2>
                <p className={body}>{p.whyItMatters}</p>

                {p.whatsNext ? (
                  <>
                    <h2 id="whats-next" className={h2}>
                      What&apos;s next
                    </h2>
                    <p className={body}>{p.whatsNext}</p>
                  </>
                ) : null}

                <div
                  id="source"
                  className={`${anchor} mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-line px-5 py-4 text-[14px]`}
                >
                  <p className="text-muted">This is a summary. Full reporting by {p.sourceName}.</p>
                  {sourceLink(`Read the original on ${p.sourceName}`, 'font-semibold text-gold-bright transition-colors hover:text-paper')}
                </div>
              </article>

              <section
                id="newsletter"
                aria-labelledby="newsletter-title"
                className={`${anchor} mt-12 grid gap-6 rounded-2xl border border-line bg-ink-raised p-6 sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center`}
              >
                <div>
                  <p id="newsletter-title" className="text-xl font-medium">
                    The Agentic Finance newsletter
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    The month in agentic finance: the stories that mattered, what is next at our events, and the people to know. One email a month.
                  </p>
                </div>
                <NewsletterForm label="Work email" />
              </section>
            </div>

            <aside aria-label="More on Agentic Finance" className="flex flex-col gap-10">
              <div className="hidden lg:block">
                <ArticleToc items={toc} />
              </div>

              {latest.length ? (
                <div>
                  <p className={sidebarTitle}>Latest articles</p>
                  <ol className="mt-4 flex flex-col gap-4">
                    {latest.map((l, i) => (
                      <li key={l.slug} className="flex gap-4">
                        <span aria-hidden className="w-4 shrink-0 text-2xl font-light leading-none text-gold">
                          {i + 1}
                        </span>
                        <Link href={`/live/news/${l.slug}`} className="text-[15px] leading-snug text-paper/90 transition-colors hover:text-gold">
                          {l.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {p.tags.length ? (
                <div>
                  <p className={sidebarTitle}>Tags</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t}>
                        <Link
                          href={`/live/news/tag/${t}`}
                          className="inline-flex rounded-full border border-line-strong px-3 py-1.5 text-[13px] text-paper/85 transition-colors hover:border-gold hover:text-gold"
                        >
                          {tagLabel(t)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="rounded-2xl border border-line bg-ink-raised p-6">
                <p className="eyebrow">Next event</p>
                <p className="mt-3 text-xl font-medium">{nextEvent.name}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {[nextEvent.date, nextEvent.venue].filter(Boolean).join(', ')}
                  {nextEvent.line ? `, ${nextEvent.line.charAt(0).toLowerCase()}${nextEvent.line.slice(1)}` : '.'}
                </p>
                <div className="mt-5">
                  <ButtonLink href={nextEvent.href} size="sm" icon="arrow-right">
                    {primaryActions.invitation.label}
                  </ButtonLink>
                </div>
              </div>

              {followUs.length ? (
                <div>
                  <p className="eyebrow !text-muted">Follow us</p>
                  <ul className="mt-4 flex gap-3">
                    {followUs.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${s.label} (opens in a new tab)`}
                          className={s.className}
                        >
                          <Icon name={s.icon} size={s.icon === 'youtube' ? 24 : 18} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </div>

      {more.length ? (
        <Section bordered tone="raised" className="!py-16 sm:!py-20" aria-labelledby="more-from-desk">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <h2 id="more-from-desk" className="display text-[length:var(--text-display-sm)]">
                More from the news desk
              </h2>
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright transition-colors hover:text-paper"
              >
                All {category.label}
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {more.map((r) => (
                <li key={r.slug}>
                  <DeskCard post={r} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'NewsArticle',
              headline: p.title,
              description: postDescription(p),
              image: [...(card ? [ogImage(card).url] : []), absoluteUrl(img.src)],
              datePublished: published,
              dateModified: published,
              author: { '@type': 'Organization', name: 'Agentic Finance News Desk', url: absoluteUrl('/live/news') },
              publisher: {
                '@type': 'Organization',
                name: site.name,
                url: absoluteUrl('/'),
                logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/agentic-finance-logo-square.png') },
              },
              mainEntityOfPage: url,
              articleSection: category.label,
              keywords: p.tags.map(tagLabel),
              isBasedOn: p.sourceUrl,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: site.name, item: absoluteUrl('/') },
                { '@type': 'ListItem', position: 2, name: 'News', item: absoluteUrl('/live/news') },
                { '@type': 'ListItem', position: 3, name: category.label, item: absoluteUrl(categoryHref) },
                { '@type': 'ListItem', position: 4, name: p.title },
              ],
            },
          ],
        }}
      />
    </>
  );
}
