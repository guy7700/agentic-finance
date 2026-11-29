# Headlines (/live/headlines)

Crypto, AI and agentic finance headlines from public RSS feeds, refreshed every day. Each item shows only the headline, a plain-text excerpt (up to 200 characters), the source, the date and a link to the original article (new tab, `rel="noopener noreferrer"`). No article text, images or logos are copied.

## How it refreshes

1. `npm run build` runs `scripts/fetch-headlines.mjs` first. It fetches every enabled feed, merges the items, removes duplicates (same link or same headline), tags topics, and writes `src/content/headlines.json`.
2. The page reads that file at build time; relative dates ("3h ago") and "last updated" are worked out in the visitor's browser.
3. The deploy workflow (`.github/workflows/deploy.yml`) builds on every push to `main` and on its daily schedule (04:00 UTC), so the headlines refresh at least once a day. For more often, add another time under `schedule:` there.
4. A feed that fails keeps its last good items: the workflow caches `.cache/headlines.json` between runs, and `src/content/headlines.json` in the repo is the fallback. The script never fails the build.

## Changing the feeds

Everything is in `src/data/headline-feeds.mjs`:

- **Add a source:** one line with `id`, `name`, `url`, `site` and the `topics` every item from it gets (`crypto`, `ai`, `agentic`).
- **Remove one:** delete its line, or set `enabled: false` with a `note` saying why.
- **Topics:** `headlineTopicKeywords` adds Crypto or AI by keyword; `headlineAgentic` decides Agentic finance (an explicit term such as "AI agent", or "agent" together with a finance word).
- **How many:** `HEADLINES_MAX` (50), `HEADLINES_PER_SOURCE` (12), `HEADLINES_RESERVED` (agentic and AI stories kept first).

Test every feed, disabled ones included, without changing anything:

```bash
node scripts/fetch-headlines.mjs --check
```

## Sources (checked 29 Nov 2026)

In use: CoinDesk, Cointelegraph, Decrypt, Bitcoin Magazine, The Block, CryptoSlate, TechCrunch (AI).
Off: VentureBeat (answers automated requests with 429), Blockworks (newest item from 7 January 2026). TradingView has no public RSS.
