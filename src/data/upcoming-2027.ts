import { events2027 } from '@/config/events-2027';
import type { ImageAsset } from './types';

/**
 * The 2027 editions: one record per event, and the only place their dates, times,
 * registration links and pages are written. The home page, /events, /events/2027,
 * the menu, the event pages, the share cards and the sitemap all read from here.
 *
 * Schedule (Tal's review, 26 Nov 2026; changed by Tal on 20 Dec 2026): Hong Kong, Dubai, Miami,
 * Paris, Singapore during Sibos week, Singapore during TOKEN2049 week. Each edition is an afternoon
 * summit (16:00 to 19:00) followed by a Founders and Funders Dinner (19:00 to 20:00), on the
 * evening before or the first day of the main conference it runs during. Miami is a daytime
 * event (Tal, 20 Dec 2026). Hong Kong is one summit with no dinner (Tal, 22 Dec 2026): see `oneSummit`.
 *
 * Where the hours are not decided, the record gives only the day and `partOfDay` (see `day()`):
 * pages then say "Evening" or "Daytime" and never show invented times.
 *
 * `dateStatus` keeps estimates honest: only 'confirmed' is shown as a plain date.
 * 'planned' (a date Tal approved for planning) and 'provisional' (the evening before
 * the main conference, picked while nothing else is set) are both shown as
 * provisional. Rio de Janeiro was dropped and The Odds Dubai lives on The Odds' own site.
 */
export type Upcoming2027 = {
  slug: string;
  /** The page's address, for good: "/events/2027/hong-kong". */
  path: string;
  /** The matching record in editions.ts ("hong-kong-2027"). */
  editionSlug: string;
  brand: 'agentic-finance' | 'the-odds';
  name: string;
  city: string;
  /** For an event that is not simply "Agentic Finance" in its city: its name under the city on cards. */
  cardName?: string;
  country: string;
  /** The industry event it runs during, as named by its organiser. */
  context: string;
  /** The conference's own name, when `context` is its week because we run the day before it opens. */
  conference?: string;
  /** True when the copy should say "on the eve of" it (Signal Week already has "Week" in its name). */
  eve?: boolean;
  /** `id` of that event in events-2027.ts, for its confirmed days. */
  contextEventId?: string;
  /** The organiser's site for that event. */
  contextUrl?: string;
  /** One line under the title. */
  subtitle: string;
  tagline: string;
  positioning: string;
  image: ImageAsset;
  /** A second photo for cards (the home page's next-event card). Defaults to `image`. */
  cardImage?: ImageAsset;
  /** A silent looping film behind the hero, in place of `image` there. */
  heroVideo?: { src: string };
  /** A muted, looping YouTube film behind the hero on wide screens, in place of `image` there (phones keep the photo). */
  heroYouTube?: { id: string; title: string };
  /** Our day: ISO start and end with the local offset, and the local zone's short name. */
  startsAt: string;
  endsAt: string;
  tz: string;
  timeZone: string;
  /**
   * Set while the hours are not decided: the part of the day we run. `startsAt` and `endsAt` then
   * span the whole local day (see `day()`), and pages show "Evening" or "Daytime" in place of times.
   */
  partOfDay?: 'evening' | 'daytime';
  /** The confirmed venue. Without it, pages name only the city. `room` is shown under the name. */
  venue?: { name: string; room?: string };
  /** One summit with keynotes, panels and networking: no dinner, and no times inside the day. */
  oneSummit?: boolean;
  dateStatus: 'confirmed' | 'planned' | 'provisional';
  /** "Up to N curated attendees", only where agreed. */
  attendees?: number;
  /** The event's own Luma registration. Without it, "Apply to attend" opens the interest form. */
  luma?: { eventId: string; url: string };
  /**
   * 'sportsfi' is The Odds Miami: SportsFi page (Tal, 16 Dec 2026). 'outline' is the same structure
   * with Agentic Finance content. Left out, the page uses the Hong Kong template.
   */
  layout?: 'outline' | 'sportsfi';
  /** False keeps the page out of search results and the sitemap. */
  published: boolean;
};

const SUBTITLE = 'Where finance leaders meet the technology of tomorrow.';

/**
 * A day whose hours are not decided yet: `startsAt` and `endsAt` span the local day, so the event
 * counts as upcoming until the day is over there. Spread it into a record with `partOfDay`.
 */
function day(date: string, utcOffset: string) {
  return { startsAt: `${date}T00:00:00${utcOffset}`, endsAt: `${date}T23:59:00${utcOffset}` };
}

/** A day with its hours, in local time: hours('2027-10-05', '16:00', '20:00', '+08:00'). */
function hours(date: string, start: string, end: string, utcOffset: string) {
  return { startsAt: `${date}T${start}:00${utcOffset}`, endsAt: `${date}T${end}:00${utcOffset}` };
}

/**
 * The days still being checked, one line each. Sibos Singapore is tentative (Tal, 20 Dec 2026);
 * Singapore during TOKEN2049 week is provisional; Miami's hours are not decided.
 */
const MIAMI_DAY = '2027-05-03';
const SIBOS_SINGAPORE_DAY = '2027-09-20';
const SINGAPORE_DAY = '2027-10-05';

export const upcoming2027: Upcoming2027[] = [
  {
    slug: 'afhk',
    path: '/events/2027/hong-kong',
    editionSlug: 'hong-kong-2027',
    brand: 'agentic-finance',
    name: 'Agentic Finance Hong Kong',
    city: 'Hong Kong',
    country: 'Hong Kong SAR',
    context: 'Consensus Hong Kong',
    contextEventId: 'consensus-hk',
    contextUrl: 'https://consensus-hongkong.coindesk.com',
    subtitle: SUBTITLE,
    tagline: 'Asia’s capital markets, and the agents entering them.',
    positioning:
      'A gateway between global institutions and Asian capital, with an active digital-asset policy agenda. A natural room for the trading, custody and market-infrastructure decisions agents will force.',
    // Tal, 22 Dec 2026: the venue is the main picture. Credited on /photo-credits.
    image: { src: '/images/hong-kong/hkcec-harbour.webp', alt: 'The Hong Kong Convention and Exhibition Centre on the waterfront, seen across Victoria Harbour', position: '72% 55%' },
    cardImage: { src: '/images/hong-kong/hk-junk-harbour.webp', alt: 'A red-sailed junk on Victoria Harbour at night, with the Hong Kong skyline behind', position: '58% 60%' },
    startsAt: '2027-02-01T16:00:00+08:00',
    // 16:00 to 20:00, the same hours as Luma (Guy, 31 Dec 2026).
    endsAt: '2027-02-01T20:00:00+08:00',
    tz: 'HKT',
    timeZone: 'Asia/Hong_Kong',
    venue: { name: 'Hong Kong Convention and Exhibition Centre', room: 'Room to be announced' },
    oneSummit: true,
    dateStatus: 'confirmed',
    attendees: 400,
    // "Agentic Finance Hong Kong" on the More & More Events calendar (checked 26 Nov 2026).
    luma: { eventId: 'evt-DTBF4KNDrFSuCux', url: 'https://luma.com/afhk27' },
    published: true,
  },
  {
    slug: 'afdubai',
    path: '/events/2027/af-dubai',
    editionSlug: 'dubai-2027',
    brand: 'agentic-finance',
    name: 'Agentic Finance Dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    context: 'TOKEN2049 Dubai week',
    conference: 'TOKEN2049 Dubai',
    contextEventId: 'token2049-dubai',
    contextUrl: 'https://www.token2049.com/dubai',
    subtitle: SUBTITLE,
    tagline: 'The Gulf’s fastest-moving market for digital assets.',
    positioning:
      'A regional hub for exchanges, fintech and digital-asset firms, and one of More & More’s two bases. Dubai is where operators come to build, license and scale.',
    image: { src: '/images/cities/dubai.webp', alt: 'Downtown Dubai at dusk, the Burj Khalifa rising above the skyline' },
    heroVideo: { src: '/video/dubai-2027-hero-ambient.mp4' },
    startsAt: '2027-04-20T16:00:00+04:00',
    endsAt: '2027-04-20T20:00:00+04:00',
    tz: 'GST',
    timeZone: 'Asia/Dubai',
    dateStatus: 'confirmed',
    // "Agentic Finance Dubai 2027" on the More & More Events calendar (checked 16 Dec 2026).
    luma: { eventId: 'evt-bwB6OLASgsPVFfY', url: 'https://luma.com/afdubai27' },
    published: true,
  },
  {
    slug: 'afmiami',
    path: '/events/2027/miami',
    editionSlug: 'miami-2027',
    // One Miami site, on The Odds' brand, with Agentic Finance inside it (Tal, 16 Dec 2026).
    brand: 'the-odds',
    name: 'The Odds Miami: SportsFi',
    cardName: 'The Odds: SportsFi',
    city: 'Miami',
    country: 'United States',
    context: 'Consensus Miami week',
    conference: 'Consensus Miami',
    contextEventId: 'consensus-miami',
    subtitle: 'Prediction markets, sports betting, tokenized teams and league finance, plus the AI agents that trade them.',
    tagline: 'The Monday between the race and Consensus.',
    positioning:
      'The Miami Grand Prix ends on Sunday 2 May. Consensus Miami opens on Tuesday 4 May. The people who run sport and the people who run markets are in the same city, and we take the day in between.',
    image: { src: '/assets/events/miami.jpg', alt: 'The Miami waterfront skyline at sunset' },
    heroYouTube: { id: 'mEU1btCYBbo', title: 'Consensus 2026 Miami, Day 1 recap (CoinDesk)' },
    // A daytime event; the hours are not decided (Tal, 20 Dec 2026).
    ...day(MIAMI_DAY, '-04:00'),
    partOfDay: 'daytime',
    tz: 'EDT',
    timeZone: 'America/New_York',
    dateStatus: 'planned',
    layout: 'sportsfi',
    published: true,
  },
  {
    slug: 'afsignal',
    path: '/events/2027/paris',
    editionSlug: 'paris-2027',
    brand: 'agentic-finance',
    name: 'Agentic Finance Paris',
    city: 'Paris',
    country: 'France',
    context: 'Signal Week',
    conference: 'Signal Week',
    contextEventId: 'signal-week',
    subtitle: SUBTITLE,
    tagline: 'European rules for autonomous finance.',
    positioning:
      'Europe sets much of the world’s regulatory tone. Paris is the room for governance, compliance and the institutional questions agentic finance has to answer before it scales.',
    image: { src: '/images/cities/paris.webp', alt: 'The Louvre pyramid in Paris, lit at night' },
    // The first day of Signal Week (6 to 7 July), per Tal (20 Dec 2026).
    startsAt: '2027-07-06T16:00:00+02:00',
    endsAt: '2027-07-06T20:00:00+02:00',
    tz: 'CEST',
    timeZone: 'Europe/Paris',
    dateStatus: 'planned',
    published: true,
  },
  {
    slug: 'afsibos',
    path: '/events/2027/singapore-sibos',
    editionSlug: 'singapore-sibos-2027',
    brand: 'agentic-finance',
    // An Agentic Finance event held during Sibos week, produced independently by More & More: not
    // part of Sibos and not connected to Swift or the Sibos organisers (Tal, 20 Dec 2026). The name
    // stays our own; pages tell the two Singapore events apart by their week (`eventLabel`).
    name: 'Agentic Finance Singapore',
    city: 'Singapore',
    country: 'Singapore',
    context: 'Sibos week',
    conference: 'Sibos',
    contextEventId: 'sibos-sg',
    subtitle: SUBTITLE,
    tagline: 'The week the world’s banks come to Singapore.',
    positioning:
      'Sibos week brings banks, market infrastructures and payment networks to Singapore. We host an independent Agentic Finance evening that week, for the people deciding how AI agents will move money through them.',
    image: { src: '/images/cities/singapore.webp', alt: 'Marina Bay at night, Gardens by the Bay and Marina Bay Sands across the water', position: '30% 50%' },
    // An evening; the date is tentative and the hours are not decided (Tal, 20 Dec 2026).
    ...day(SIBOS_SINGAPORE_DAY, '+08:00'),
    partOfDay: 'evening',
    tz: 'SGT',
    timeZone: 'Asia/Singapore',
    dateStatus: 'provisional',
    published: true,
  },
  {
    slug: 'afsingapore',
    path: '/events/2027/singapore',
    editionSlug: 'singapore-2027',
    brand: 'agentic-finance',
    name: 'Agentic Finance Singapore',
    city: 'Singapore',
    country: 'Singapore',
    context: 'TOKEN2049 Singapore week',
    conference: 'TOKEN2049 Singapore',
    contextEventId: 'token2049-sg',
    contextUrl: 'https://www.token2049.com/singapore',
    subtitle: SUBTITLE,
    tagline: 'Back where the series began.',
    positioning:
      'Asia’s financial centre and home of the first edition. The second Singapore room builds on 2026: the same seniority, sharper questions.',
    image: { src: '/images/cities/singapore-cbd.webp', alt: 'Singapore’s financial district at sunset, seen from above Marina Bay' },
    // The evening before TOKEN2049 Singapore (6 to 7 October), picked provisionally (Tal, 26 Nov 2026).
    // The date is still being checked (20 Dec 2026): change SINGAPORE_DAY above.
    ...hours(SINGAPORE_DAY, '16:00', '20:00', '+08:00'),
    tz: 'SGT',
    timeZone: 'Asia/Singapore',
    dateStatus: 'provisional',
    published: true,
  },
];

export function getUpcoming2027(slug: string): Upcoming2027 | undefined {
  return upcoming2027.find((p) => p.slug === slug);
}

/** The 2027 page at `path` ("/events/2027/hong-kong"). */
export function getUpcoming2027ByPath(path: string): Upcoming2027 | undefined {
  return upcoming2027.find((p) => p.path === path);
}

/** The next edition: the first one whose day has not ended. Static pages are rebuilt daily. */
export function nextEdition2027(now = Date.now()): Upcoming2027 {
  return upcoming2027.find((p) => Date.parse(p.endsAt) > now) ?? upcoming2027[upcoming2027.length - 1];
}

/** The editions after `p`, in date order. */
export function editionsAfter(p: Upcoming2027): Upcoming2027[] {
  return upcoming2027.slice(upcoming2027.indexOf(p) + 1);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function parts(p: Upcoming2027, iso: string) {
  const d = new Date(iso);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: p.timeZone }).format(d);
  return {
    weekday: f({ weekday: 'long' }),
    day: f({ day: 'numeric' }),
    month: f({ month: 'long' }),
    monthShort: f({ month: 'short' }),
    year: f({ year: 'numeric' }),
    time: f({ hour: '2-digit', minute: '2-digit', hour12: false }),
  };
}

const PART_OF_DAY = { evening: 'Evening', daytime: 'Daytime' } as const;

/**
 * Everything a page needs to show an edition's day: "Monday 1 February 2027", "16:00 to 18:00 HKT",
 * "1 Feb". Without decided hours, `time` is "Evening" or "Daytime" and `start` and `end` are empty.
 */
export function eventDate(p: Upcoming2027) {
  const s = parts(p, p.startsAt);
  const e = parts(p, p.endsAt);
  const part = p.partOfDay ? PART_OF_DAY[p.partOfDay] : undefined;
  return {
    long: `${s.weekday} ${s.day} ${s.month} ${s.year}`,
    medium: `${s.day} ${s.month} ${s.year}`,
    short: `${s.day} ${s.monthShort}`,
    monthYear: `${s.month} ${s.year}`,
    weekday: s.weekday,
    start: part ? '' : s.time,
    end: part ? '' : e.time,
    time: part ?? `${s.time} to ${e.time} ${p.tz}`,
    /** The same within a sentence: "16:00 to 18:00 HKT", or "in the evening". */
    timeInline: part ? (p.partOfDay === 'evening' ? 'in the evening' : 'during the day') : `${s.time} to ${e.time} ${p.tz}`,
    /** False while only the part of the day is known. */
    hasHours: !part,
    /** True when the day may still move: shown with a "Provisional" note. */
    provisional: p.dateStatus !== 'confirmed',
  };
}

/**
 * Start and end for structured data (schema.org Event): the full date and time, or only the day
 * while the hours are not decided, so search engines are never given invented times.
 */
export function eventSchemaDates(p: Upcoming2027): { startDate: string; endDate: string } {
  if (!p.partOfDay) return { startDate: p.startsAt, endDate: p.endsAt };
  return { startDate: p.startsAt.slice(0, 10), endDate: p.endsAt.slice(0, 10) };
}

/**
 * The programme of the day, from its times: the summit, then the Founders and Funders Dinner.
 * Without decided hours it names the part of the day; a daytime event has no dinner.
 * An event with `oneSummit` gets its three parts, without times.
 */
export function eventPlan(p: Upcoming2027): { when?: string; title: string; body: string }[] {
  if (p.oneSummit) {
    return [
      { title: 'Keynotes', body: 'The leaders of the companies and institutions shaping the market, on one stage.' },
      { title: 'Panels', body: 'Bankers, founders, investors and regulators, on the questions the industry has to answer.' },
      { title: 'Networking', body: 'Hand-selected guests, curated introductions, light food and beverages.' },
    ];
  }
  const { start, end, time, hasHours } = eventDate(p);
  const dinner = '19:00';
  const summit = { title: 'The Summit', body: 'Keynotes, panels and curated discussions on AI agents in finance, with private rooms for business meetings.' };
  const supper = { title: 'Founders and Funders Dinner', body: 'Founders, investors and institutions at one table, to carry the afternoon’s conversations forward.' };
  const room = { when: 'Throughout', title: 'The room', body: 'Hand-selected guests, curated introductions, light food and beverages.' };
  if (!hasHours) {
    return p.partOfDay === 'daytime'
      ? [{ when: time, ...summit }, room]
      : [{ when: time, ...summit }, { when: 'After the summit', ...supper, body: 'Founders, investors and institutions at one table, to carry the conversations forward.' }, room];
  }
  return [{ when: `${start} to ${dinner}`, ...summit }, { when: `${dinner} to ${end}`, ...supper }, room];
}

/**
 * The event's name for lists and pickers, with its week when another event shares the city:
 * "Agentic Finance Singapore 2027, during Sibos week". `suffix` follows the name (" 2027").
 */
export function eventLabel(p: Upcoming2027, suffix = ''): string {
  const shared = upcoming2027.some((x) => x !== p && x.city === p.city);
  return shared ? `${p.name}${suffix}, ${contextLine(p)}` : `${p.name}${suffix}`;
}

/** "during TOKEN2049 Dubai week", or "on the eve of Signal Week". `cap` starts it with a capital. */
export function contextLine(page: Upcoming2027, cap = false): string {
  const line = `${page.eve ? 'on the eve of' : 'during'} ${page.context}`;
  return cap ? line[0].toUpperCase() + line.slice(1) : line;
}

/** The month of the anchor event: "July 2027", or "2027" without a confirmed date. */
export function contextMonth(page: Upcoming2027): string {
  const ev = events2027.find((e) => e.id === page.contextEventId);
  if (!ev?.start) return '2027';
  const [y, m] = ev.start.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "21 to 22 April 2027", from the anchor event's confirmed days. Empty when they are not confirmed. */
export function contextDates(page: Upcoming2027): string {
  const ev = events2027.find((e) => e.id === page.contextEventId);
  if (!ev?.start || !ev.end) return '';
  const [sy, sm, sd] = ev.start.split('-').map(Number);
  const [ey, em, ed] = ev.end.split('-').map(Number);
  if (sy === ey && sm === em) return sd === ed ? `${sd} ${MONTHS[sm - 1]} ${sy}` : `${sd} to ${ed} ${MONTHS[sm - 1]} ${sy}`;
  return `${sd} ${MONTHS[sm - 1]} to ${ed} ${MONTHS[em - 1]} ${ey}`;
}
