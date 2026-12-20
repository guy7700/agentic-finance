---
name: speaker-page
description: Add a speaker to agentic-finance.live from a LinkedIn URL and an event name. Researches the speaker, checks the mailbox for what was agreed, writes the entry in src/data/speakers.ts with headshot and company logo, and opens a draft pull request for review. Use when someone types /speaker-page or asks to add or announce a speaker for an Agentic Finance event.
argument-hint: <LinkedIn URL> "<Event name>" ["<Talk title>"]
---

# Speaker page

Build one speaker's entry for the all-speakers page (`/speakers`), their profile page (`/speakers/<slug>`) and the event page, then open a **draft pull request** and report what is still missing.

## Inputs

Parse them from the arguments. Ask only for what is missing.

| Input | Example | Required |
|---|---|---|
| LinkedIn profile URL | `https://www.linkedin.com/in/<handle>` | Yes |
| Event name | `Hong Kong 2027` | Yes |
| Talk title or topic | `Agents that hold money` | No, take it from the mailbox if it is there |

Map the event name to an edition slug. 2027 editions are in `src/data/upcoming-2027.ts` (`editionSlug`: `hong-kong-2027`, `dubai-2027`, `miami-2027`, `paris-2027`, `singapore-sibos-2027`, `singapore-2027`); older ones in `src/data/editions.ts`. If the name matches none, or more than one, ask.

## How the site stores a speaker

There are no per-speaker HTML pages to write. Everything comes from one record:

- **`src/data/speakers.ts`**: one JSON-style object per speaker, typed by `Speaker` in `src/data/types.ts`. Fields: `slug`, `name`, `title`, `organization`, `photo`, `photoAlt`, `logo?`, `links` (`linkedin`, `website`, `x`, `instagram`), `bio`, `expertise` (3 to 4 tags), `editions` (edition slugs).
- The **event page** lists everyone whose `editions` includes that edition slug (`src/components/editions/UpcomingEdition.tsx`). The **profile page** and the **all-speakers** card are built from the same record. So the event page and the all-speakers page link to each other automatically.
- **Headshot**: `public/images/speakers/<slug>.webp`, portrait 4:5, **880 x 1100** (most recent files), face centred, WebP.
- **Thumbnail**: `public/images/speakers/thumb/<slug>.webp`, **440 x 550** WebP. Cards on `/speakers` and the event pages load this file (`speakerThumb()` in `src/lib/paths.ts`); without it the card photo is blank.
- **Logo**: `public/images/logos/<company>.svg` (or `.png`), **transparent background**. The site renders every logo pure white, so a logo with a filled background shows as a white box.
- **Talk and time**: sessions live in `src/data/sessions.ts`. Only add a session if the title and time are confirmed in the mailbox; otherwise list them as missing.

Before writing, open `src/data/speakers.ts`, `src/data/types.ts` and two recent entries for the same edition, and copy their shape, field order, comment style and tone exactly. The structure in the repo wins over anything in this file.

## Steps

1. **Profile.** From the LinkedIn URL get: full name, current title, company, location, the About text, and the headshot at the highest resolution available. If LinkedIn will not load, say so and use the speaker's own site or company page instead.
2. **Company.** Find the company's official website and its logo (SVG preferred, else PNG with a transparent background). Do not take logos from logo-aggregator sites.
3. **Research.** Public internet only: no Slack or other internal tools. Find the speaker's recent talks, articles, podcasts and news from the last two years. Note 3 to 5 facts worth mentioning, each with its source URL.
4. **Mailbox check.** Using the Gmail connector, search for the speaker's name, email and company. Summarise any correspondence: who invited them, the agreed talk title, session time, and any bio or photo they sent. **What the speaker sent us beats LinkedIn.** Say whose mailbox the connector is signed in to; the team's agreed mailbox is Tal's, so if it is someone else's, say so in the report. If no Gmail connector is connected, skip this step and list it as missing.
5. **Write the copy.**
   - `bio`: 60 to 90 words, third person, present tense, from the sources above. Paragraphs separated by `\n\n`.
   - A one-line version (max 20 words) for the report, in case the card needs it.
   - `photoAlt`: `"<Name>, <Title> at <Company>"`.
   - `expertise`: 3 to 4 short tags in the style of existing entries.
   - House style: short and direct, no slogans, **no em or en dashes anywhere**, British spelling as in existing bios.
6. **Images.**
   - Headshot: use it only if it is public (LinkedIn, company site, press kit) or the speaker sent it. Crop to 4:5 around the face and save as WebP 880 x 1100 with `sharp` (already a dependency), e.g. `node -e "require('sharp')('in.jpg').resize(880,1100,{fit:'cover',position:'attention'}).webp({quality:82}).toFile('public/images/speakers/<slug>.webp')"`. If the source is smaller than 880 wide, keep its size at 4:5 and flag it.
   - Thumbnail: from the saved headshot, `node -e "require('sharp')('public/images/speakers/<slug>.webp').resize(440,550,{fit:'cover'}).webp({quality:80}).toFile('public/images/speakers/thumb/<slug>.webp')"`.
   - Logo: save to `public/images/logos/`, reusing an existing file if the company already has one.
7. **Add the entry.** Insert the record in `src/data/speakers.ts` with the other speakers of the same edition, above it a one-line comment naming the edition and where the facts came from (as existing entries do). If the speaker already exists, do not duplicate: add the edition slug to their `editions` and update only fields that are out of date, listing every change in the report.
8. **Check.** Run `npm run typecheck` and `npm run lint`. If a dev server can run, open `/speakers/<slug>`, `/speakers` and the event page and look at the card, photo and logo. Confirm the card photo on `/speakers` actually loads (a missing thumbnail shows as an empty box).
9. **Draft pull request.** Create a branch `speaker/<slug>` from `main`, commit the data change and images, push the branch, and open a **draft** pull request against `main` with `gh pr create --draft`. The PR description holds the report below. Give the PR link. **Never merge, and never push to `main`**: `main` deploys straight to the live site.
10. **Report.** In chat and in the PR description:
    - Sources used, with links.
    - Conflicts, e.g. title differs between LinkedIn and the mailbox, and which one you used.
    - Missing items: photo quality, logo, talk title, session time, mailbox check.
    - The one-line bio.
    - Then ask only about those gaps.

## Rules

- No invented facts, titles, quotes, talk titles or times. If a fact is not in a source, leave it out and list it as missing. Never use TBC or TBD placeholders on the site.
- A photo only if it is public or the speaker sent it.
- Flag anything unverified in the report.
- Do not change dates, Luma links or other event details; those live in `src/data/upcoming-2027.ts` and are out of scope.
