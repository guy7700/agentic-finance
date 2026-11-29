/**
 * Live programming (Tal's review, 26 Nov 2026). The two January 2027 X Spaces are provisional
 * dates picked for the site only: they are not scheduled or published on X. Past episodes and
 * webinars are listed only once they have happened; none are invented. The Block Space of 13 April
 * 2026 is More & More's own case study (mnm.live), with its figures as published there.
 */
export type LiveItem = {
  id: string;
  title: string;
  /** "Thursday 14 January 2027" */
  date: string;
  day: string;
  month: string;
  time: string;
  summary: string;
  status: 'upcoming' | 'past';
  provisional?: boolean;
  /** Recording or listing, once it exists. */
  href?: string;
  /** Artwork for a past episode (4:5). */
  image?: { src: string; alt: string; width: number; height: number };
  /** Headline figures for a past episode. */
  stats?: { value: string; label: string }[];
  /** Co-host, with a link to its X profile. */
  cohost?: { name: string; handle: string; href: string };
};

export const liveSchedule: { spaces: LiveItem[]; webinars: LiveItem[] } = {
  spaces: [
    {
      id: 'spaces-2027-01-14',
      title: 'Agentic finance in 2027: what changes this year',
      date: 'Thursday 14 January 2027',
      day: '14',
      month: 'Jan',
      time: '15:00 UTC · on X',
      summary: 'The year ahead for AI agents in payments, trading and banking: where they are live, where regulators stand, and what institutions are testing.',
      status: 'upcoming',
      provisional: true,
    },
    {
      id: 'spaces-2027-01-28',
      title: 'Road to Hong Kong: agents, liability and the banks',
      date: 'Thursday 28 January 2027',
      day: '28',
      month: 'Jan',
      time: '15:00 UTC · on X',
      summary: 'Who is accountable when an agent moves money? A conversation ahead of Agentic Finance Hong Kong and Consensus Hong Kong.',
      status: 'upcoming',
      provisional: true,
    },
    {
      id: 'spaces-2026-04-13-the-block',
      title: 'Prediction Markets Live, with The Block',
      date: 'Monday 13 April 2026',
      day: '13',
      month: 'Apr',
      time: '1h 8m · on X',
      summary:
        "More & More's first X Space, hosted with The Block: a live conversation on prediction markets for a global crypto audience, two days before The Odds at Paris Blockchain Week.",
      status: 'past',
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
