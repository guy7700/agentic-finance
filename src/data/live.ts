/**
 * Live programming: the X Spaces and webinars, and the only place their dates and times are written.
 * The home page's Live section, /live, /live/virtual-events and the news index all read from here.
 *
 * Each session's day and time is one line, `startsAt` (ISO, in UTC). A session counts as upcoming
 * until `LIVE_WINDOW_MS` after it starts, then moves to the past list by itself: at the daily
 * rebuild, and in the visitor's browser in between (FreshOnly).
 *
 * The 2027 X Spaces are planned (the two in January: Tal, 20 Dec 2026; Agentic Commerce added
 * 29 Dec 2026): their final dates are to be confirmed on X, so they carry `dateStatus: 'planned'`
 * and show "Date to be confirmed". The January titles are working titles. No host, speakers or
 * Space link exist yet, so none are shown; a Space without `href` links to our X profile for the
 * reminder. Past episodes and webinars are listed only once they have happened; none are invented.
 * The Block Space of 13 April 2026 is More & More's own case study (mnm.live), with its figures as
 * published there.
 */
export type LiveItem = {
  id: string;
  title: string;
  /**
   * When it starts, in UTC: "2027-01-11T13:11:00Z". A day alone ("2026-04-13") when the time is
   * not known; then no time is shown.
   */
  startsAt: string;
  /** 'planned' until the final date is confirmed on X: shown as "Date to be confirmed". */
  dateStatus: 'confirmed' | 'planned';
  summary: string;
  /** How long a past session ran, as shown: "1h 8m". */
  length?: string;
  /** Recording or listing, once it exists. */
  href?: string;
  /** Artwork for a past episode (4:5). */
  image?: { src: string; alt: string; width: number; height: number };
  /** Headline figures for a past episode. */
  stats?: { value: string; label: string }[];
  /** Co-host, with a link to its X profile. */
  cohost?: { name: string; handle: string; href: string };
};

/** How long after its start a session still counts as upcoming (an X Space runs about an hour). */
export const LIVE_WINDOW_MS = 2 * 60 * 60 * 1000;

export const liveSchedule: { spaces: LiveItem[]; webinars: LiveItem[] } = {
  spaces: [
    {
      id: 'spaces-pqc',
      // Working title (20 Dec 2026).
      title: 'Post-quantum cryptography: is finance ready?',
      startsAt: '2027-01-11T13:11:00Z',
      dateStatus: 'planned',
      summary:
        'Quantum computers threaten the encryption behind payments, custody and the keys AI agents hold. What post-quantum cryptography (PQC) means for banks and builders, and how soon they need to move.',
    },
    {
      id: 'spaces-kya',
      // Working title (20 Dec 2026). No time was given: the same slot as the PQC Space.
      title: 'Know Your Agent: who is behind the agent that pays?',
      startsAt: '2027-01-25T13:11:00Z',
      dateStatus: 'planned',
      summary:
        'Before an agent can pay, trade or open an account, someone has to know whose it is and what it may do. How Know Your Agent (KYA) checks could work, a week before Agentic Finance Hong Kong.',
    },
    {
      id: 'spaces-agentic-commerce',
      title: 'Agentic Commerce',
      // The day only: no time was given.
      startsAt: '2027-02-22',
      dateStatus: 'planned',
      summary:
        'AI agents are starting to search, choose and pay on behalf of shoppers. What agentic commerce changes for merchants, banks and payment companies, and what has to be in place before an agent can buy.',
    },
    {
      id: 'spaces-2026-04-13-the-block',
      title: 'Prediction Markets Live, with The Block',
      startsAt: '2026-04-13',
      dateStatus: 'confirmed',
      length: '1h 8m',
      summary:
        "More & More's first X Space, hosted with The Block: a live conversation on prediction markets for a global crypto audience, two days before The Odds at Paris Blockchain Week.",
      image: {
        src: '/images/live/x-space-the-block.webp',
        alt: 'Prediction Markets Live, an X Space hosted by The Block on 13 April 2026: 1h 8m, 42K tuned in',
        width: 1122,
        height: 1402,
      },
      stats: [
        { value: '42K', label: 'Tuned in' },
        { value: '1h 8m', label: 'Live on X' },
        { value: 'The Block', label: 'Co-host' },
      ],
      cohost: { name: 'The Block', handle: '@theblockglobal', href: 'https://x.com/theblockglobal' },
    },
  ],
  webinars: [],
};

/** Where to follow the live programme. */
export const liveChannels = {
  x: 'https://x.com/afinancesummit',
};

const hasTime = (item: LiveItem) => item.startsAt.length > 10;
const startMs = (item: LiveItem) => Date.parse(hasTime(item) ? item.startsAt : `${item.startsAt}T00:00:00Z`);

/** The moment a session leaves the upcoming list, as ISO (for FreshOnly in the browser). */
export function liveUntil(item: LiveItem): string {
  return new Date(startMs(item) + (hasTime(item) ? LIVE_WINDOW_MS : 24 * 60 * 60 * 1000)).toISOString();
}

export function isUpcoming(item: LiveItem, now = Date.now()): boolean {
  return Date.parse(liveUntil(item)) > now;
}

/** Upcoming sessions, soonest first. */
export function upcomingLive(items: LiveItem[], now = Date.now()): LiveItem[] {
  return items.filter((i) => isUpcoming(i, now)).sort((a, b) => startMs(a) - startMs(b));
}

/**
 * Past sessions, latest first. Only confirmed ones: a planned session whose date passes drops out
 * of the upcoming list without being shown as held.
 */
export function pastLive(items: LiveItem[], now = Date.now()): LiveItem[] {
  return items.filter((i) => i.dateStatus === 'confirmed' && !isUpcoming(i, now)).sort((a, b) => startMs(b) - startMs(a));
}

/**
 * How a session's day and time are shown everywhere, in UTC: "Monday 11 January 2027", "11", "Jan",
 * "13:11 UTC". `tbc` is true while the date is planned ("Date to be confirmed").
 */
export function liveDate(item: LiveItem) {
  const d = new Date(startMs(item));
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' }).format(d);
  return {
    iso: item.startsAt,
    long: `${f({ weekday: 'long' })} ${f({ day: 'numeric' })} ${f({ month: 'long' })} ${f({ year: 'numeric' })}`,
    medium: `${f({ day: 'numeric' })} ${f({ month: 'short' })} ${f({ year: 'numeric' })}`,
    day: f({ day: 'numeric' }),
    month: f({ month: 'short' }),
    time: hasTime(item) ? `${f({ hour: '2-digit', minute: '2-digit', hour12: false })} UTC` : '',
    tbc: item.dateStatus === 'planned',
  };
}

/** The label a planned session carries wherever its date is shown. */
export const DATE_TBC = 'Date to be confirmed';
