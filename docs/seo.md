# SEO

## In the code (checked 29 Nov 2026)

- **Titles, descriptions, canonicals, social cards:** every page gets them from `pageMetadata()` in `src/lib/seo.ts`. Audit of all 206 built pages: no missing or duplicate titles or descriptions, every title under 65 characters, every description 86 to 160 characters, one H1 per page, absolute canonical, og:image and twitter:card everywhere. The company and speaker page templates were lengthened (they produced 35 to 69 character descriptions). Indexing is switched on only in production (`NEXT_PUBLIC_ALLOW_INDEXING`), so a local build shows noindex everywhere.
- **Structured data (JSON-LD):**
  - Organization on every page (`src/app/layout.tsx`): `@id` https://agentic-finance.live/#organization, name, url, description, email, a 512 px square logo (`/brand/agentic-finance-logo-square.png`), contact points (partnerships, general).
  - More & More appears as the parent organisation, with its LinkedIn, X and Instagram as `sameAs`. These social accounts are More & More's, not Agentic Finance's.
  - Other types:
    - WebSite on the home page.
    - BreadcrumbList on every page with a breadcrumb trail (`Breadcrumbs.tsx`).
    - Event on the event pages, built from `src/data/upcoming-2027.ts` for 2027.
    - Person on the speaker pages.
    - BlogPosting on news posts, VideoObject on /about/brand, FAQPage on the FAQ pages.
- **Favicons:** `src/app/icon.svg` plus `icon1.png` (48), `icon2.png` (96), `icon3.png` (192) and `apple-icon.png` (180), generated from the SVG.
- **Sitemap and robots:** `src/app/sitemap.ts` and `src/app/robots.ts`. Search Console property https://agentic-finance.live/ is verified and the sitemap is submitted.
- `/live/news/page/2/` is a placeholder the static export needs until the blog has a second page. It is marked noindex until then.

Validate after a change: Google Rich Results Test (https://search.google.com/test/rich-results) and https://validator.schema.org on the home page, an event page, a speaker page and a news post.

## Knowledge Panel: off-site checklist

A panel cannot be created from code. What helps Google connect "Agentic Finance" to one entity:

1. **Own profiles.** Agentic Finance has no social profiles of its own (the site links More & More's). For a panel under the Agentic Finance name, create at least a LinkedIn page and an X account named "Agentic Finance", link them from the site, then add them to the Organization `sameAs` in `src/app/layout.tsx`.
2. **One description everywhere.** Use the same name and one-sentence description on LinkedIn, X, Instagram, Luma and Crunchbase as `site.description` in `src/config/site.ts`.
3. **Wikidata.** Create an item for Agentic Finance (instance of: conference series) with official website https://agentic-finance.live, organiser More & More, and the social profiles. Only facts that can be sourced.
4. **Search Console.** Already verified; resubmit the sitemap after large changes.
5. **Claim the panel.** Once a panel shows for a search on "Agentic Finance", use "Claim this knowledge panel" on it and verify with the Search Console account.

## Redirects from mnm.live

The old Singapore 2026 and The Odds pages on mnm.live redirect (301, page to page) to their pages here. The redirects live in the mnm.live repository, not in this one: GitHub Pages cannot send server redirects. mnm.live stays the More & More company site, so Search Console's Change of Address tool must NOT be used. It is only for moving a whole domain.
