# Publishing the daily article

One article a day from the agentic finance space. Each article is one JSON file. It appears in the "Latest news" block on the home page, and gets its own page under `/live/news`. There is no RSS feed (removed on Tal's feedback, 24 Nov 2026). Publishing never needs a code change: adding the file is the whole job.

## Where the file goes

```
src/content/daily/YYYY-MM-DD-<slug>.json
```

For example `src/content/daily/2026-10-26-agentic-payments-pilot.json`. The date prefix keeps the folder in order; the site reads the date from inside the file.

## Fields

| Field | Required | Rules |
| --- | --- | --- |
| `title` | yes | Our own headline, not the source's. Up to 140 characters. |
| `slug` | yes | Short English words for the company and topic, lowercase, joined by hyphens, unique, no dates. Becomes `/live/news/<slug>/`. `page`, `about`, `category` and `tag` are reserved. Never change a published slug (if you must, add a forward in `src/data/redirects.mjs`). |
| `date` | yes | Publication date, `YYYY-MM-DD`. A future date waits for that day's build. |
| `summary` | yes | 2 to 4 sentences in our own words. Never copy text from the article. Up to 900 characters. |
| `whyItMatters` | yes | One sentence on why it matters for finance. Up to 300 characters. |
| `sourceName` | yes | The outlet that first published the story, as readers know it, e.g. `CNBC`. When the link is a republished copy, name the original first and the site second: `CoinLive (via Longbridge)`. Never our own name (the build stops). With no source on record, do not publish the story, and never guess one. |
| `sourceUrl` | yes | The original article, `https://` only. |
| `time` | no | Time of publication, `HH:MM` in UTC. Shown in the byline and used in the structured data. Leave it out when not known: the page then shows the date alone. |
| `category` | yes for new posts | One of `payments-commerce`, `regulation-policy`, `banking`, `identity-trust`, `markets-trading` (labels in `src/data/news-taxonomy.ts`). Older posts without it are filed by their tags. |
| `dek` | yes for new posts | The line under the headline. Up to 220 characters. |
| `keyTakeaways` | yes for new posts | Three short sentences in our own words, each up to 240 characters. Shown as "Key takeaways". |
| `whatsNext` | no | Only when there is real content: what comes next. Adds a "What's next" section. |
| `tags` | yes for new posts | 8 to 10 tag slugs: companies, products, countries or regions, regulators, topics, e.g. `["aws", "stripe", "agentic-payments"]`. Use the slugs in `TAGS` in `src/data/news-taxonomy.ts` so every name is spelled the same way; add a new one there with its label. Each tag gets a page at `/live/news/tag/<slug>/` (kept out of search until it has 3 articles). |
| `seoTitle` | yes for new posts | The short headline for the browser tab and search results, before " \| Agentic Finance": up to 42 characters, so the whole title stays within 60. Lead with the main company. Never cut mid-word. The page headline stays the full `title`. |
| `metaDescription` | yes for new posts | 140 to 155 characters: what happened, then why it matters. |
| `draft` | no | `true` keeps the entry off the live site (it still shows on a local preview). Defaults to `false`. |
| `rank` | no | Order within a day: `1` is the day's lead story, shown in the home page hero. |
| `image` | no | Only an image we own or license that is about the story, never one of our event photos (the build accepts only `/images/blog/` and `/images/news/`): `{ "src": "/images/blog/<file>.webp", "alt": "...", "credit": "..." }`. Put the file in `public/images/blog/` first. |

**The picture.** With no `image`, the card shows the source article's own share image, loaded from the publisher's site with a small "Image: <outlet>" credit (Guy, 2 Dec 2026). `scripts/fetch-source-images.mjs` finds it on the next build and records it in `src/content/source-images.json`; it skips logos and outlets that turn the lookup away. If there is none, or it stops loading, the card shows the News Desk artwork, `public/images/news/news-desk.webp` (Tal, 22 Dec 2026: never an event photo). To keep the artwork on a post, set its entry in `source-images.json` to `null`.

**The source.** Every card and the top of every article say "Source: <publisher>", linked to the original (Tal, 22 Dec 2026). One component does it, `src/components/news/SourceLine.tsx`: use it wherever a story is listed. Every listing also shows the story's picture; if space is tight, drop the subtitle.

**Alt text and caption.** Each entry in `source-images.json` can carry an `alt` (what the picture shows, no keyword lists) and a `caption` (shown under the picture on the article page, with the credit on the right). The lookup fills `alt` from the publisher's `og:image:alt` when they give one; otherwise write both by hand after looking at the picture. A later `--all` lookup keeps them while the picture stays the same.

## The article page

Tomer's template (2 Dec 2026): category label, headline (the page's only H1), `dek`, "Source: <publisher>" linked to the original, then "Summary by Agentic Finance News Desk" (linked to `/live/news/about/`) with date, time in UTC and reading time, share buttons, the picture with its caption and credit, then the H2 sections `#key-takeaways`, `#what-happened` (the `summary`), `#why-it-matters`, `#whats-next` (only with `whatsNext`), the source box `#source` and the newsletter box `#newsletter`. The sidebar has "In this article", the latest articles, the tags, the next event and Follow us. Under it, "More from the news desk" shows four articles of the same category (topped up with the newest of the others).

Search: the title tag is `seoTitle | Agentic Finance`; the page carries Open Graph article tags (published time, section, one `article:tag` per tag), `max-image-preview:large`, and one JSON-LD graph with a `NewsArticle` and its `BreadcrumbList` (Agentic Finance › News › category › headline). `/news-sitemap.xml` lists the last 2 days' articles and is rebuilt on every deploy. Category pages: `/live/news/category/<slug>/`.

Em dashes and en dashes are turned into commas or hyphens automatically, so copy stays within the house style.

## Example

```json
{
  "title": "Will AI agents pull deposits away from banks?",
  "slug": "ai-agents-bank-deposits",
  "date": "2026-10-23",
  "summary": "Investors are asking whether AI agents acting for customers could move deposits away from banks. Analysts quoted by CNBC think the risk is overstated, at least for now.",
  "whyItMatters": "Deposits are a bank's cheapest funding, so agents that move money for customers reach the core of the banking model.",
  "sourceName": "CNBC",
  "sourceUrl": "https://www.cnbc.com/investingclub/2026/10/23/ai-agents-could-disrupt-bank-deposits-why-wall-street-may-be-overreacting.html",
  "tags": ["banking", "ai-agents"],
  "draft": true
}
```

This entry is in the repo as a draft so the templates can be tested. It never appears on the live site.

## How it goes live

The site is a static build on GitHub Pages, deployed by `.github/workflows/deploy.yml`:

1. **The daily news job** (below) commits each file to `main` in `guy7700/agentic-finance` through the GitHub contents API (`PUT /repos/guy7700/agentic-finance/contents/src/content/daily/<file>.json`), signed in to the `gh` CLI as `guy7700`.
2. **The push triggers a deploy.** The site rebuilds and publishes in about two to three minutes.
3. **A scheduled build runs every day at 04:00 UTC.** It publishes entries whose date has arrived and drops entries more than 14 days old from the home page block.

To publish by hand, add the file on github.com (Add file, then Create new file) and commit it to `main`.

## Checks

Every entry is checked during the build. A missing field, a bad date, a duplicate slug or a non-https link stops the build, the Actions log names the file and the problem, and the live site stays as it was until the file is fixed.

The home page block, right under the hero, lists the 3 newest published entries from the last 14 days. An entry leaves the block once it is 14 days old, and the block hides when none is left; every entry stays on `/live/news`. The age is checked at build time and again in the visitor's browser, so the block never shows stale news even if a daily build is missed.


## From the Agentic Finance Wire (26 Nov 2026)

The Wire (claude.ai artifact "Agentic Finance Wire") scores the day's stories and stores them in its own database: `articles` (title, source, url, summary, score, verdict, category, `featured` date) and `briefs` (one per day, with the `top` story ids). The site's news archive started from the Wire's top stories of 24 to 26 November, one file each, with `rank` from the brief's order.

Never publish a Wire article's `angle` field: it holds internal outreach notes. Use the Wire's `summary` (our own words) and write `whyItMatters`; keep `title` our own headline.

**Automatic publishing (since 27 Nov 2026, approved by Guy).** A scheduled task in the Claude desktop app on Guy's Mac, "Agentic Finance: daily news from the Wire → website" (`agentic-finance-daily-news`, prompt in `~/.claude/scheduled-tasks/agentic-finance-daily-news/SKILL.md`), runs every day at about 08:30 Israel time, after the Wire's 07:00 run. It:

1. reads that day's brief from the Wire's database (read-only) and its first 1 to 3 `top` articles;
2. skips a story whose link is already on the site, and never reuses a slug;
3. writes one post per story in the article template's format (updated 2 Dec 2026, approved by Guy): our own headline, short slug, the UTC date and time of publishing, one `category`, a `dek`, three `keyTakeaways`, the Wire's `summary`, a one-sentence `whyItMatters` drawn only from the summary and the brief, the publication name, the link, 8 to 10 tags from `TAGS` in `src/data/news-taxonomy.ts` (a new slug only when its label spells the name right), `seoTitle`, `metaDescription` and `rank` from the brief's order. Never the `angle` field;
4. checks each file against the build's rules (its own check script also enforces the template's lengths, the category list and exactly 3 takeaways), then commits it straight to `main` through the GitHub API (it never touches a local checkout);
5. waits for the deploy, deletes its own post if the build fails, and checks the post answers on `/live/news/<slug>/` and the rank-1 title shows on the home page. Its report names any new tag slugs and names it left out, so they can be added to `TAGS`.

When the Wire has no brief for the day (as happened from 10 December 2026), it looks for 1 to 3 stories itself (approved by Guy, 27 Dec 2026): it searches the web, reads each source page, and uses only events from the last 5 days that are not on the site yet, with the original publisher named. Its report then says that the Wire is empty. When a brief exists but lists no stories, or nothing found is good enough, it publishes nothing. It runs while the Claude app is open (a missed run starts when the app next opens), in Auto mode. To pause it, turn it off under Scheduled in the app's sidebar; to change what it writes, edit the task there. The website itself makes no AI calls, so the old `scripts/latest-article.mjs` and its ANTHROPIC_API_KEY secret are gone for good.

**Media partners (BeInCrypto, CoinDesk and others):** reproducing their articles or images needs their permission. What to ask each partner for: an RSS feed or API of headlines, summaries and links that may be shown on agentic-finance.live, written permission to show their article images (or an image feed), and the attribution format they require. Until then, posts show our own summary and link to the original.
