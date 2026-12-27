import Link from 'next/link';
import { PostPhoto } from '../blog/PostPhoto';
import { DateTbc, UntilOver } from '../live/LiveDate';
import { NewsletterForm } from '../live/NewsletterForm';
import { LiveNav } from '../live/LiveNav';
import { Breadcrumbs, type Crumb } from '../ui/Breadcrumbs';
import { Icon } from '../ui/Icon';
import { JsonLd } from '../ui/JsonLd';
import { Container } from '../ui/Layout';
import { DeskCard } from './DeskCard';
import { SourceLine } from './SourceLine';
import { StoryRow } from './StoryRow';
import { site } from '@/config/site';
import { liveChannels, liveDate, liveSchedule, upcomingLive } from '@/data/live';
import { CATEGORIES, tagLabel, type NewsCategory } from '@/data/news-taxonomy';
import {
  archiveMonths,
  editorsPicks,
  formatPostDateShort,
  getPosts,
  postCategory,
  postImage,
  postsInCategory,
  postTime,
  readMinutes,
  type DailyPost,
} from '@/lib/daily';
import { cn } from '@/lib/cn';
import { absoluteUrl } from '@/lib/paths';

/**
 * The news index (Tomer's "News index – redesign" and SEO brief, 2 Dec 2026), shared by
 * /live/news/, its numbered pages, the category, tag and monthly archive pages:
 *
 * breadcrumb, hero (one H1 that does not change daily), topic bar, top stories (lead H2, two
 * secondary H3, a "Latest" list), newsletter, "More from the news desk" (H3 cards), one section per
 * category (index only), X Spaces, editor's picks and trending tags, then older stories and the
 * monthly archive. Every headline and picture links to our article page; "Source: …"
 * on every card links to the original (Tal, 22 Dec 2026). JSON-LD: CollectionPage, ItemList (the stories in display order) and
 * BreadcrumbList.
 */

export type NewsIndexProps = {
  /** Path of this page, e.g. "/live/news/category/banking" (canonical, JSON-LD). */
  path: string;
  /** Crumbs after "Agentic Finance" (the last one is this page). */
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
  /** The page's meta description, repeated in its CollectionPage. */
  description: string;
  /** The stories of this page, newest first. */
  posts: DailyPost[];
  /** Highlighted in the topic bar: "all" on the news index, a category slug on its page. */
  currentTopic?: 'all' | string;
  /** One section per category (the index's first page only). */
  categorySections?: boolean;
  /** Numbered pages of the index. */
  pager?: { page: number; pages: number };
};

/** /live/news/ and its numbered pages: /live/news/page/2/ … */
export const newsPageHref = (page: number) => (page <= 1 ? '/live/news' : `/live/news/page/${page}`);

/** "Wed 2 Dec 2026", in UTC: the day the page was built (the site rebuilds every morning and on every new story). */
const todayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const todayLine = () => `Today in agentic finance · ${todayFormat.format(new Date())}`;

const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
/** "Regulation & Policy" → "Regulation", for the narrow "Latest" list. */
const shortLabel = (c: NewsCategory) => c.label.split(' & ')[0];
const articleHref = (p: DailyPost) => `/live/news/${p.slug}`;
const categoryHref = (c: NewsCategory) => `/live/news/category/${c.slug}`;

/** A picture whose alt text is the story's headline (SEO brief: every image described, at minimum by its headline). */
function withHeadline(p: DailyPost) {
  const img = postImage(p);
  return { ...img, alt: p.title, fallback: img.fallback ? { ...img.fallback, alt: p.title } : undefined };
}

const zoom = 'object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]';
const stretched = 'transition-colors after:absolute after:inset-0 group-hover:text-gold';
const meta = 'text-[13px] text-muted';
const sectionTitle = 'display text-[length:var(--text-display-sm)]';
const sectionHead = 'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-line pb-4';
const moreLink = 'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright transition-colors hover:text-paper';

function CategoryLabel({ category, className }: { category: NewsCategory; className?: string }) {
  return (
    <Link href={categoryHref(category)} className={cn('eyebrow relative z-[2] self-start transition-colors hover:text-paper', className)}>
      {category.label}
    </Link>
  );
}

function LeadStory({ post }: { post: DailyPost }) {
  return (
    <article className="group relative flex min-w-0 flex-col">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-ink-raised">
        <PostPhoto img={withHeadline(post)} describe preload credit="bottom-right" sizes="(min-width: 1024px) 46vw, 100vw" className={zoom} />
      </div>
      <CategoryLabel category={postCategory(post)} className="mt-5 !text-[11px]" />
      <h2 className="mt-3 text-balance text-[clamp(1.75rem,1.3rem+1.6vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.015em]">
        <Link href={articleHref(post)} className={stretched}>
          {post.title}
        </Link>
      </h2>
      {post.dek ?? post.summary ? <p className="mt-3 line-clamp-3 text-[17px] leading-relaxed text-muted">{post.dek ?? post.summary}</p> : null}
      <SourceLine post={post} className="mt-3 !text-[15px]" />
      <p className={cn(meta, 'mt-1')}>
        <time dateTime={post.date}>{formatPostDateShort(post)}</time> · {readMinutes(post)} min read
      </p>
    </article>
  );
}

function SecondaryStory({ post }: { post: DailyPost }) {
  return (
    <article className="group relative flex flex-col border-b border-line pb-6">
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-ink-raised">
        <PostPhoto img={withHeadline(post)} describe credit="bottom-right" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw" className={zoom} />
      </div>
      <CategoryLabel category={postCategory(post)} className="mt-4 !text-[10px]" />
      <h3 className="mt-2 text-[19px] font-medium leading-snug">
        <Link href={articleHref(post)} className={stretched}>
          {post.title}
        </Link>
      </h3>
      <SourceLine post={post} className="mt-2" />
      <p className={cn(meta, 'mt-1')}>
        <time dateTime={post.date}>{formatPostDateShort(post)}</time>
      </p>
    </article>
  );
}

function LatestBox({ posts, footer }: { posts: DailyPost[]; footer?: { label: string; href: string } }) {
  return (
    <aside aria-labelledby="latest-title" className="rounded-2xl border border-line bg-ink-raised px-6 py-5">
      <p id="latest-title" className="eyebrow flex items-center gap-2">
        <span aria-hidden className="size-2 rounded-full bg-gold" />
        Latest
      </p>
      <ol className="mt-1">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-line py-3.5">
            <StoryRow
              post={p}
              meta={
                <p className="mb-1 text-[12px] text-muted">
                  <time dateTime={p.date}>{dayMonth.format(new Date(postTime(p)))}</time> · {shortLabel(postCategory(p))}
                </p>
              }
            />
          </li>
        ))}
      </ol>
      {footer ? (
        <Link href={footer.href} className={cn(moreLink, 'mt-4')}>
          {footer.label}
          <Icon name="arrow-right" size={14} />
        </Link>
      ) : null}
    </aside>
  );
}

function CompactCard({ post }: { post: DailyPost }) {
  return (
    <article className="group relative flex items-start gap-4">
      <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-ink-raised sm:w-28">
        <PostPhoto img={withHeadline(post)} describe sizes="112px" className={zoom} />
      </div>
      <div className="min-w-0">
        <h3 className="text-[16px] font-medium leading-snug">
          <Link href={articleHref(post)} className={stretched}>
            {post.title}
          </Link>
        </h3>
        <SourceLine post={post} className="mt-1.5" />
        <p className={cn(meta, 'mt-0.5')}>
          <time dateTime={post.date}>{formatPostDateShort(post)}</time>
        </p>
      </div>
    </article>
  );
}

function TopicBar({ current }: { current?: string }) {
  const topics = [{ slug: 'all', label: 'All stories', href: '/live/news' }, ...CATEGORIES.filter((c) => postsInCategory(c.slug).length).map((c) => ({ slug: c.slug, label: c.label, href: categoryHref(c) }))];
  return (
    <nav aria-label="News topics" className="py-5">
      <ul className="flex flex-wrap gap-2">
        {topics.map((t) => {
          const on = t.slug === current;
          return (
            <li key={t.slug}>
              <Link
                href={t.href}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors',
                  on ? 'border-gold bg-gold font-semibold text-ink' : 'border-line-strong text-paper/85 hover:border-gold hover:text-gold',
                )}
              >
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The most used tags of the last 30 days of stories (all stories when that leaves too few). */
function trendingTags(count = 12): string[] {
  const posts = getPosts();
  if (!posts.length) return [];
  const since = postTime(posts[0]) - 30 * 24 * 60 * 60 * 1000;
  const tally = (list: DailyPost[]) => {
    const c = new Map<string, number>();
    for (const p of list) for (const t of p.tags) c.set(t, (c.get(t) ?? 0) + 1);
    return [...c].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
  };
  const recent = tally(posts.filter((p) => postTime(p) >= since));
  return (recent.length >= count ? recent : [...new Set([...recent, ...tally(posts)])]).slice(0, count);
}

function Spaces() {
  const spaces = upcomingLive(liveSchedule.spaces).slice(0, 2);
  if (!spaces.length) return null;
  return (
    <section aria-labelledby="spaces-title" className="mt-16 grid gap-8 rounded-2xl border border-line p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-center">
      <div>
        <p className="eyebrow">Virtual events</p>
        <h2 id="spaces-title" className={cn(sectionTitle, 'mt-3')}>
          Agentic Finance on X Spaces
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">Live audio conversations with the people building agentic finance.</p>
        <Link href="/live/virtual-events" className={cn(moreLink, 'mt-5')}>
          All virtual events
          <Icon name="arrow-right" size={14} />
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {spaces.map((s) => (
          <UntilOver key={s.id} item={s}>
            <li className="flex flex-col rounded-xl bg-ink-raised p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
                <time dateTime={liveDate(s).iso}>{[liveDate(s).medium, liveDate(s).time].filter(Boolean).join(' · ')}</time>
              </p>
              {liveDate(s).tbc ? <DateTbc className="mt-2 self-start" /> : null}
              <p className="mt-2 flex-1 text-lg font-medium leading-snug">{s.title}</p>
              <a href={s.href ?? liveChannels.x} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-bright transition-colors hover:text-paper">
                Set a reminder
                <Icon name="arrow-right" size={14} />
                <span className="sr-only"> (follow Agentic Finance on X, opens in a new tab)</span>
              </a>
            </li>
          </UntilOver>
        ))}
      </ul>
    </section>
  );
}

export function NewsIndex({ path, crumbs, eyebrow, title, intro, description, posts, currentTopic, categorySections, pager }: NewsIndexProps) {
  const [lead, ...rest] = posts;
  const secondary = rest.slice(0, 2);
  const latest = rest.slice(2, 7);
  // The index's first page shows 4 cards (its 12 stories in all); other pages list every remaining story.
  const grid = categorySections ? rest.slice(7, 11) : rest.slice(7);
  const shown = [lead, ...secondary, ...latest, ...grid].filter(Boolean);
  const picks = editorsPicks(5);
  const tags = trendingTags(12);
  const months = archiveMonths();
  const older = pager && pager.page < pager.pages ? newsPageHref(pager.page + 1) : undefined;
  const newer = pager && pager.page > 1 ? newsPageHref(pager.page - 1) : undefined;
  const sections = categorySections
    ? [...CATEGORIES]
        .sort((a, b) => Number(b.slug === 'regulation-policy') - Number(a.slug === 'regulation-policy'))
        .map((c) => ({ category: c as NewsCategory, posts: postsInCategory(c.slug).slice(0, 3) }))
        .filter((s) => s.posts.length)
    : [];
  const url = absoluteUrl(path);
  const allCrumbs: Crumb[] = [{ label: site.name, href: '/' }, ...crumbs];

  return (
    <>
      <div className="pt-[calc(var(--header-h)+32px)]">
        <Container>
          <Breadcrumbs items={crumbs} structuredData={false} />

          <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-line pb-8 pt-8">
            <div className="max-w-3xl">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="mt-4 text-balance text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em]">{title}</h1>
              <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{intro}</p>
            </div>
            <LiveNav current="news" />
          </header>

          <TopicBar current={currentTopic} />
        </Container>
      </div>

      <Container className="pb-20">
        {lead ? (
          <section aria-label="Top stories" className="mt-2 grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)_minmax(0,0.95fr)]">
            <LeadStory post={lead} />
            {secondary.length ? (
              <div className="flex flex-col gap-6">
                {secondary.map((p) => (
                  <SecondaryStory key={p.slug} post={p} />
                ))}
              </div>
            ) : null}
            {latest.length ? (
              <div className="lg:col-span-2 xl:col-span-1">
                <LatestBox
                  posts={latest}
                  footer={categorySections ? (older ? { label: 'Older stories', href: older } : undefined) : { label: 'All news', href: '/live/news' }}
                />
              </div>
            ) : null}
          </section>
        ) : (
          <p className="lede mt-8">The first story is on its way.</p>
        )}

        <section
          aria-label="Newsletter"
          className="mt-16 grid gap-6 rounded-2xl border border-line bg-ink-raised p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center"
        >
          <div>
            <p className="eyebrow">Newsletter · Monthly</p>
            <p className="mt-2 text-2xl font-medium">The Agentic Finance newsletter</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">The month in agentic finance: the stories that mattered, what is next at our events, and the people to know.</p>
          </div>
          <NewsletterForm label="Work email" />
        </section>

        {grid.length ? (
          <section aria-labelledby="more-from-desk" className="mt-16">
            <div className={sectionHead}>
              <h2 id="more-from-desk" className={sectionTitle}>
                More from the news desk
              </h2>
            </div>
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {grid.map((p) => (
                <li key={p.slug}>
                  <DeskCard post={p} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {sections.map((s) => (
          <section key={s.category.slug} aria-labelledby={`cat-${s.category.slug}`} className="mt-16">
            <div className={sectionHead}>
              <h2 id={`cat-${s.category.slug}`} className={sectionTitle}>
                {s.category.label}
              </h2>
              <Link href={categoryHref(s.category)} className={moreLink}>
                See all<span className="sr-only"> {s.category.label} news</span>
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {s.posts.map((p) => (
                <li key={p.slug}>
                  <CompactCard post={p} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <Spaces />

        {picks.length || tags.length ? (
          <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            {picks.length ? (
              <section aria-labelledby="picks-title">
                <h2 id="picks-title" className={cn(sectionTitle, 'border-b border-line pb-4')}>
                  Editor&apos;s picks
                </h2>
                <ol className="mt-6 flex flex-col gap-5">
                  {picks.map((p, i) => (
                    <li key={p.slug}>
                      <StoryRow
                        post={p}
                        lead={
                          <span aria-hidden className="w-6 shrink-0 text-[28px] font-light leading-none text-gold">
                            {i + 1}
                          </span>
                        }
                      />
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {tags.length ? (
              <section aria-labelledby="tags-title">
                <h2 id="tags-title" className={cn(sectionTitle, 'border-b border-line pb-4')}>
                  Trending tags
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <li key={t}>
                      <Link
                        href={`/live/news/tag/${t}`}
                        className="inline-flex min-h-9 items-center rounded-full border border-line-strong px-3.5 text-[14px] text-paper/85 transition-colors hover:border-gold hover:text-gold"
                      >
                        {tagLabel(t)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : null}

        <nav aria-label="Older stories and archive" className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-line pt-7">
          <div className="flex flex-wrap gap-3">
            {newer ? (
              <Link href={newer} rel="prev" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper/85 transition-colors hover:border-gold hover:text-gold">
                <Icon name="arrow-left" size={14} />
                Newer stories
              </Link>
            ) : null}
            {older ? (
              <Link href={older} rel="next" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-bright transition-colors hover:bg-gold hover:text-ink">
                Older stories
                <Icon name="arrow-right" size={14} />
              </Link>
            ) : null}
          </div>
          {months.length ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-muted">
              <span>Archive:</span>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {months.map((m) => (
                  <li key={m.href}>
                    <Link href={m.href} aria-current={m.href === path ? 'page' : undefined} className="text-gold-bright transition-colors hover:text-paper">
                      {m.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </nav>
      </Container>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${url}#page`,
              url,
              name: title,
              description,
              isPartOf: { '@type': 'WebSite', name: site.name, url: absoluteUrl('/') },
              publisher: {
                '@type': 'Organization',
                name: site.name,
                logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/agentic-finance-logo-square.png') },
              },
              mainEntity: { '@id': `${url}#list` },
            },
            {
              '@type': 'ItemList',
              '@id': `${url}#list`,
              itemListElement: shown.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(articleHref(p)) })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: allCrumbs.map((c, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: c.label,
                ...(c.href && i < allCrumbs.length - 1 ? { item: absoluteUrl(c.href) } : {}),
              })),
            },
          ],
        }}
      />
    </>
  );
}
