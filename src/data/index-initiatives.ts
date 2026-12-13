/**
 * The Index (Tal's review, 26 Nov 2026): three initiatives, the AiFi 100, the Industry Map and
 * Quarterly Reports. The Q4 2026 research (report, map, AiFi 100 directory) was published on 13 Dec 2026
 * and taken down the same day: Tal holds the release until 1 January 2027 (user, 13 Dec 2026). Until
 * then each page is a waitlist (IndexWaitlist) and the site must not name any ranked or mapped company.
 * The full pages and files are in commit 1c9631c (the XLSX workbook never goes on the site).
 * The AiFi 100 replaces the name "Agentic Finance 100". It is ranked by Agentic Finance from public
 * evidence; never describe it as ranked by a consortium.
 */

export const indexRelease = { date: '1 January 2027' };

export const reportCover = '/images/research/agentic-finance-q4-2026-cover.webp';

export const indexInitiatives = [
  {
    href: '/af100/list',
    title: 'AiFi 100',
    body: '100 companies in agentic finance, ranked on the public evidence of what their agents can do with money. Out 1 January 2027.',
    icon: 'chart' as const,
  },
  {
    href: '/af100/map',
    title: 'Industry Map',
    body: 'Who does what in a financial task, with each company placed once. Out 1 January 2027.',
    icon: 'globe' as const,
  },
  {
    href: '/af100/reports',
    title: 'Quarterly Reports',
    body: 'The state of agentic finance each quarter. The first edition, Q4 2026, is out 1 January 2027.',
    icon: 'database' as const,
  },
];
