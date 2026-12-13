/**
 * The Index (Tal's review, 26 Nov 2026): three initiatives, the AiFi 100, the Industry Map and
 * Quarterly Reports. First release 10 Dec 2026 (published on the site 13 Dec 2026, user): the Q4 2026
 * report, the Agentic AI Industry Map and the AiFi 100 directory. The XLSX workbook is not published on
 * the site (user, 13 Dec 2026). The AiFi 100 replaces
 * the name "Agentic Finance 100" (user, 13 Dec 2026). It is ranked by Agentic Finance from public
 * evidence; no institution, company or research council rates it, so never describe it as ranked by
 * a consortium. Copy follows the files' own wording.
 */

/** Research files, served from /public. The Q4 report and the map are gated (ReportDownloadForm) at unlisted addresses. */
export const researchFiles = {
  report: '/research/2026-q4/r-8ea1aa7e478e/agentic-finance-q4-2026.pdf',
  reportCover: '/images/research/agentic-finance-q4-2026-cover.webp',
  map: '/research/2026-q4/m-3b1533470421/agentic-ai-industry-map-q4-2026.pdf',
  mapImage: '/images/research/agentic-ai-industry-map-q4-2026.webp',
  directory: '/research/2026-q4/aifi-100-directory-dec-2026.pdf',
};

export const aifiMethod = [
  {
    title: 'Eligibility',
    body: 'An operating company with a documented product, usable software, named trial or deployment. One firm per profile, one primary role on the map. Standalone protocols and passive investors are excluded.',
  },
  {
    title: 'Readiness (MPS)',
    body: 'The Mandate Passage Score sums five ratings from 0 to 2: interface, delegated identity, commitment, oversight and record. A zero in identity or oversight caps it at 5.',
  },
  {
    title: 'Leadership (DRI)',
    body: 'The Delegated Reach Index weights economic role (30%), external use (30%), portability (25%) and traction (15%), scaled to 10.',
  },
  {
    title: 'Ranking',
    body: 'AiFi = 0.40 × MPS + 0.60 × DRI. Ties break on DRI, then commitment, then alphabetical order. Scores are shown to one decimal.',
  },
];

export const quarterlyReports = [
  {
    title: 'The State of Agentic Finance',
    quarter: 'Q4 2026',
    date: '10 December 2026',
    summary: 'Delegated payments, treasury risk and the economics of autonomous execution. 50 pages, with the provisional AiFi 100.',
  },
];

export const reportContents = [
  { title: 'Definitions and milestones', body: 'How to classify a decision, from assisted research to bilateral delegation.' },
  { title: 'Demand, capital and trading', body: 'Network transfers, merchant orders, funding and trade volume, reconciled.' },
  { title: 'Treasury and liquidity', body: 'Bank mandates, a payment simulation and tokenized cash.' },
  { title: 'Infrastructure, loss and recourse', body: 'Consent, billing, recovery and regulatory questions across four markets.' },
  { title: 'Operating economics', body: 'Retained revenue, paid requests and break-even intervention costs.' },
  { title: 'AiFi 100 results', body: 'The scoring rules, score sensitivity, sector effects and prior event relationships.' },
];

export const indexInitiatives = [
  {
    href: '/af100/list',
    title: 'AiFi 100',
    body: '100 companies across 15 roles, compared on the public evidence of what their agents can do with money. Provisional December 2026 edition.',
    icon: 'chart' as const,
  },
  {
    href: '/af100/map',
    title: 'Industry Map',
    body: 'Who does what in a financial task: five functions, fifteen roles, each company placed once.',
    icon: 'globe' as const,
  },
  {
    href: '/af100/reports',
    title: 'Quarterly Reports',
    body: 'The state of agentic finance each quarter. The first edition, Q4 2026, is out now.',
    icon: 'database' as const,
  },
];
