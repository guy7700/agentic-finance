import type { Metadata } from 'next';
import { cn } from '@/lib/cn';
import { notFound } from 'next/navigation';
import { CommunityLogoWall, type CommunityLogo } from '@/components/network/CommunityLogoWall';
import { NetworkForm } from '@/components/network/NetworkForm';
import { NetworkGraphic } from '@/components/network/NetworkGraphic';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Container, Section, SectionHeader } from '@/components/ui/Layout';
import { getNetworkPage, networkPages, startupCompetition, vcAfterJoin } from '@/data/network';
import { organizations } from '@/data/partners';
import { companyHref } from '@/lib/companies';
import { pageMetadata } from '@/lib/seo';

// Every valid path is generated at build time; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return networkPages.map((p) => ({ audience: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/network/[audience]'>): Promise<Metadata> {
  const { audience } = await params;
  const p = getNetworkPage(audience);
  if (!p) return {};
  return pageMetadata({ title: `${p.card.title}: join the Agentic Finance Network for free`, description: p.description ?? p.lede, path: `/network/${p.slug}` });
}

/**
 * One Network landing page per group (Tal's review, 26 Nov 2026): the first screen says joining
 * is free and holds the form (name, email, company); then logos, what we bring to this group,
 * and the supporting detail. Paid tiers are not part of this journey.
 */
/** Logos from the site's own company records for this group, added to the logo pack's (Tal, 29 Nov 2026: logos only, no name lists). */
function extraLogos(group: string): CommunityLogo[] {
  return organizations
    .filter((o) => o.group === group && o.logo)
    .map((o) => ({ company: o.name, id: o.id, group, website: o.url ?? companyHref(o.id) ?? '', file: o.logo!, display: o.invertLogo ? 'card' : 'plain', generatedWhite: false, symbolOnly: false }));
}

/** Grid spans so a 2-column (tablet) and 3-column (desktop, 6 tracks) grid never leaves an empty cell. */
function cellSpan(i: number, n: number) {
  const tablet = n % 2 === 1 && i === n - 1 ? 'sm:col-span-2' : '';
  const rest = n % 3;
  const desktop = rest === 1 && i === n - 1 ? 'lg:col-span-6' : rest === 2 && i >= n - 2 ? 'lg:col-span-3' : 'lg:col-span-2';
  return `${tablet} ${desktop}`;
}

export default async function NetworkAudiencePage({ params }: PageProps<'/network/[audience]'>) {
  const { audience } = await params;
  const p = getNetworkPage(audience);
  if (!p) notFound();

  return (
    <>
      {/* 1-2. Headline and the free form, together on the first screen */}
      <header className="relative isolate overflow-hidden border-b border-line">
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink-deep">
          <NetworkGraphic className="absolute -right-24 top-10 h-[620px] w-[620px] opacity-40 sm:opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_15%_30%,rgb(209_182_121/0.12),transparent_70%)]" />
        </div>
        <Container className="pb-16 pt-[calc(var(--header-h)+32px)] sm:pb-20">
          <Breadcrumbs items={[{ label: 'Network', href: '/network' }, { label: p.card.title }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
            <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                <Icon name="check" size={14} />
                Free to join
              </p>
              <h1 className="display mt-6 text-[clamp(2.1rem,1.5rem+2.4vw,3.6rem)]">{p.title}</h1>
              <p className="lede mt-5 max-w-xl text-paper/85">{p.lede}</p>
            </div>
            <div id="apply" className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start edge-gold relative rounded-2xl border border-gold/40 bg-ink-card/95 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <p className="eyebrow">{p.form.eyebrow}</p>
              <h2 className="display-tight mt-3 text-[clamp(1.6rem,1.3rem+1vw,2.2rem)]">{p.form.title}</h2>
              {p.form.lede ? <p className="mt-2 text-muted">{p.form.lede}</p> : null}
              <div className="mt-7">
                <NetworkForm page={p} />
              </div>
            </div>
            <div className="lg:col-start-1 lg:row-start-2">
              <ul className="mt-8 flex flex-col gap-3">
                {p.benefits.slice(0, 4).map((b) => (
                  <li key={b.title} className="flex gap-3 text-paper/90">
                    <Icon name="check" size={18} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <strong className="font-semibold">{b.title}.</strong> <span className="text-muted">{b.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {p.stats ? (
                <dl className="mt-8 grid max-w-lg grid-cols-3 border-t border-line pt-6">
                  {p.stats.map((s, i) => (
                    <div key={s.label} className={`flex flex-col-reverse gap-1 ${i > 0 ? 'border-l border-line pl-4' : 'pr-4'}`}>
                      <dt className="text-[13px] leading-snug text-muted">{s.label}</dt>
                      <dd className="serif-figure text-3xl leading-none text-gold">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>
        </Container>
      </header>

      {/* 3. Logos and social proof */}
      <Section bordered className="!py-16">
        <Container>
          <SectionHeader title={p.logos.label} size="md" lede="Members of the Agentic Finance Network. Each logo opens the company's site." />
          <div className="mt-10">
            <CommunityLogoWall group={p.audience} extra={extraLogos(p.audience)} />
          </div>
        </Container>
      </Section>

      {/* 4. What we bring to this group */}
      <Section bordered tone="raised">
        <Container>
          <SectionHeader eyebrow="Free membership" title={p.benefitsTitle} lede={p.benefitsLede} />
          {/* No empty cell on the last row (Tomer, 29 Nov 2026): the last items widen to fill it. */}
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-6">
            {p.benefits.map((b, i) => (
              <li key={b.title} className={cn('flex flex-col gap-3 bg-ink-raised p-6', cellSpan(i, p.benefits.length))}>
                <span className="text-lg font-semibold leading-snug">{b.title}</span>
                <span className="leading-relaxed text-muted">{b.body}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href="#apply" size="lg" icon="arrow-up">
              {p.primaryCta}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* 5. Supporting information */}
      {p.audience === 'startup' ? (
        <Section bordered>
          <Container>
            <SectionHeader title={startupCompetition.title} lede={startupCompetition.intro} />
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {startupCompetition.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-line bg-ink-card/50 p-6">
                  <span className="font-mono text-sm text-gold">0{i + 1}</span>
                  <p className="mt-3 text-lg font-semibold">{s.title}</p>
                  <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-muted">{startupCompetition.tracks}</p>
          </Container>
        </Section>
      ) : null}

      {p.audience === 'vc' ? (
        <Section bordered>
          <Container>
            <SectionHeader eyebrow="After you join" title="What lands in your inbox as a member." />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {vcAfterJoin.map((b) => (
                <li key={b.title} className="flex flex-col gap-3 bg-ink p-6">
                  <span className="text-lg font-semibold">{b.title}</span>
                  <span className="leading-relaxed text-muted">{b.body}</span>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

    </>
  );
}
