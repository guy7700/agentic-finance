import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Playfair_Display, Space_Grotesk } from 'next/font/google';
import { GoogleTag } from '@/components/analytics/GoogleTag';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { JsonLd } from '@/components/ui/JsonLd';
import { contacts, site, social, moreAndMoreSocial } from '@/config/site';
import { getOgCard } from '@/lib/og/cards';
import { absoluteUrl } from '@/lib/paths';
import { ogImage } from '@/lib/seo';
import './globals.css';

// The typography of mnm.live/agentic-finance-abu-dhabi: Space Grotesk for text
// and headings, Cormorant Garamond italic for accent words and large figures.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

// The home page tagline (Guy, 2 Dec 2026).
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.canonicalBase),
  title: {
    default: 'Agentic Finance: AI agents in finance summits',
    template: '%s · Agentic Finance',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: 'More & More', url: 'https://mnm.live' }],
  creator: 'More & More',
  publisher: 'More & More',
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
  // Pages set their own preview; this covers the few that do not (the 404 page).
  openGraph: { siteName: site.name, locale: 'en_GB', type: 'website', images: [ogImage(getOgCard('/')!)] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#0A1428',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${cormorant.variable} ${playfair.variable}`}>
      {/* Browser extensions (Grammarly and others) add attributes to <body> before React loads; ignore those, not the page's own markup. */}
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': `${absoluteUrl('/')}#organization`,
            name: 'Agentic Finance',
            url: absoluteUrl('/'),
            description: site.description,
            email: contacts.general,
            logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/agentic-finance-logo-square.png'), width: 512, height: 512 },
            image: absoluteUrl('/brand/agentic-finance-logo-square.png'),
            contactPoint: [
              { '@type': 'ContactPoint', contactType: 'partnerships', email: contacts.partnerships },
              { '@type': 'ContactPoint', contactType: 'general enquiries', email: contacts.general },
            ],
            sameAs: social.filter((x) => x.short === 'LinkedIn' || x.short === 'X' || x.short === 'Instagram').map((x) => x.href),
            // More & More (the producer) with its own profiles.
            parentOrganization: {
              '@type': 'Organization',
              name: 'More & More',
              url: 'https://mnm.live',
              sameAs: moreAndMoreSocial,
            },
          }}
        />
        <GoogleTag />
      </body>
    </html>
  );
}
