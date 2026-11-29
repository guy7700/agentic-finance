import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { socialIcon } from '@/components/layout/SiteFooter';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import { JsonLd } from '@/components/ui/JsonLd';
import { Container, Section } from '@/components/ui/Layout';
import { getTeamMember, team } from '@/data/about';
import { absoluteUrl } from '@/lib/paths';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getTeamMember((await params).slug);
  if (!m) return {};
  return pageMetadata({
    title: `${m.name}, ${m.role} at More & More`,
    description: m.bio[0],
    path: `/about/team/${m.slug}`,
  });
}

const LINKS = [
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'x', label: 'X' },
  { key: 'website', label: 'Website' },
] as const;

/** A team member's page (Tal, 29 Nov 2026: a page per team member). */
export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getTeamMember((await params).slug);
  if (!m) notFound();
  const others = team.filter((o) => o.slug !== m.slug);
  const links = LINKS.filter((l) => m.links[l.key]);
  return (
    <>
      <Section className="!pb-12 !pt-28 sm:!pt-32">
        <Container>
          <Breadcrumbs items={[{ label: 'About Us', href: '/about/more-and-more' }, { label: 'Team', href: '/about/more-and-more#team' }, { label: m.name }]} />
          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-start lg:gap-16">
            <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-line">
              <Img src={m.photo} alt={`${m.name}, ${m.role} at More & More`} fill sizes="320px" className="object-cover" priority />
            </div>
            <div>
              <p className="mono-label text-gold">More &amp; More · Team</p>
              <h1 className="display mt-4 text-[length:var(--text-display-sm)]">{m.name}</h1>
              <p className="mt-3 text-lg text-paper/85">
                {m.role}
                {m.location ? <span className="text-muted"> · {m.location}</span> : null}
              </p>
              <div className="prose-af mt-8 max-w-2xl text-[17px]">
                {m.bio.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              {links.length ? (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {links.map((l) => (
                    <li key={l.key}>
                      <a
                        href={m.links[l.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/40 px-4 text-[13px] font-semibold text-paper transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
                      >
                        <Icon name={socialIcon[l.label] ?? 'globe'} size={16} className="text-gold" />
                        {l.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-10">
                <ButtonLink href="/about/contact" variant="outline">
                  Contact the team
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <Section bordered>
        <Container>
          <p className="mono-label">Also on the team</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            <li>
              <Link href="/speakers/tal-mor" className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-card p-4 hover:border-gold/60">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-full border border-line">
                  <Img src="/images/more-and-more/tal-mor-founder.jpg" alt="" fill sizes="56px" position="50% 20%" className="object-cover" />
                </span>
                <span>
                  <span className="block font-semibold group-hover:text-gold">Tal Mor</span>
                  <span className="block text-sm text-muted">Founder and CEO</span>
                </span>
              </Link>
            </li>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/about/team/${o.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-card p-4 hover:border-gold/60">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full border border-line">
                    <Img src={o.photo} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-semibold group-hover:text-gold">{o.name}</span>
                    <span className="block text-sm text-muted">{o.role}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: m.name,
          jobTitle: m.role,
          worksFor: { '@type': 'Organization', name: 'More & More', url: 'https://mnm.live' },
          image: absoluteUrl(m.photo),
          url: absoluteUrl(`/about/team/${m.slug}`),
          sameAs: Object.values(m.links).filter(Boolean),
        }}
      />
    </>
  );
}
