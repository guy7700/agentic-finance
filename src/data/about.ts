import type { FaqGroup, Metric } from './types';

/** More & More track record, as published on mnm.live and the Abu Dhabi site. */
export const producerMetrics: Metric[] = [
  { value: '100+', label: 'Events organised' },
  { value: '250+', label: 'Deals and introductions' },
  { value: '$50M+', label: 'Sponsorship value facilitated' },
  { value: '5+', label: 'Continents' },
];

/** More & More's track record (not Tal's personal one): the four figures Tal approved on 26 Nov 2026, worded as published on mnm.live. */
export const trackRecord = producerMetrics;

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  /** Short bio, from public sources only (Guy's team pack, 27 Nov 2026). */
  bio: string[];
  location?: string;
  links: { linkedin?: string; x?: string; website?: string };
};

/**
 * The team (Tal, 26 Nov 2026: Tal, Guy, Tomer and Mia, with photos and roles). Tal leads the founder
 * section; the others are always shown (Tal, 29 Nov 2026: "why hide the team?") and each has a page at
 * /about/team/<slug>. Bios are Guy's team pack (27 Nov 2026), from public sources; education is left
 * out until confirmed.
 */
export const team: TeamMember[] = [
  {
    slug: 'guy-kaufman',
    name: 'Guy Kaufman',
    role: 'Head of Partnerships',
    photo: '/images/team/guy-kaufman.webp',
    location: 'Israel',
    bio: [
      'Guy Kaufman is Head of Partnerships at More & More, where he leads business development, sponsorships and strategic relationships across AI, Web3 and finance.',
      'He helps convene founders, investors and senior decision-makers at the company’s invitation-only events, including the Agentic Finance summit series.',
      'Before moving into business development, he worked in cybersecurity consulting and cloud security at BDO Israel, Questrade Financial Group and TrustNet.',
    ],
    links: { linkedin: 'https://www.linkedin.com/in/guy-kaufman', x: 'https://x.com/kaufweb3', website: 'https://kaufweb3.xyz/' },
  },
  {
    slug: 'tomer-friedman',
    name: 'Tomer Friedman',
    role: 'Chief Marketing Officer',
    photo: '/images/team/tomer-friedman.webp',
    location: 'Tel Aviv',
    bio: [
      'Tomer Friedman is Chief Marketing Officer at More & More, where he leads marketing for the company’s global events and business-development programmes, including the Agentic Finance summit series.',
      'A marketing and digital executive with more than 15 years of experience, he previously served as Chief Marketing Officer at CryptoJungle and the Blockchain and Digital Currency College (BDCC), where he led branding, go-to-market and growth, and earlier was CEO of 42 Studio.',
    ],
    links: { linkedin: 'https://www.linkedin.com/in/tomer-friedman' },
  },
  {
    slug: 'mia-milasevic',
    name: 'Mia Milasevic',
    role: 'Head of Customer Success',
    photo: '/images/team/mia-milasevic.webp',
    location: 'Washington, D.C.',
    bio: [
      'Mia Milasevic is Head of Customer Success at More & More, where she works with partners and clients around the company’s events and business-development programmes.',
      'A former conference manager at Party Action People, she has also worked independently with Web3, tech and B2B brands on event strategy, speaker and sponsor coordination, and LinkedIn marketing, including side events during the Ethereum Foundation’s Devconnect week.',
    ],
    links: { linkedin: 'https://www.linkedin.com/in/miamilasevic' },
  },
];

export const getTeamMember = (slug: string) => team.find((m) => m.slug === slug);

/** Kept for reference; "Four ways into the room" left the site (Tal, 26 Nov 2026). */
export const producerServices = [
  {
    name: 'Events organisation',
    body: 'Curated side events, private dinners, roundtables and invite-only summits, designed to put the right decision-makers in the same room.',
  },
  {
    name: 'VIP delegations',
    body: 'Professionally led delegations to the world’s most significant conferences, with access, briefings and structured introductions.',
  },
  {
    name: 'Deal facilitation',
    body: 'Warm connections between investors, founders and strategic partners, with hands-on support from first meeting to signed terms.',
  },
  {
    name: 'Networking as a service',
    body: 'Long-term community building and targeted introductions: an always-on relationship engine for growth and institutional reach.',
  },
];

export const producerTimeline = [
  { when: 'Abu Dhabi · 2025', what: 'Web2 to Web3 Summit', note: 'Co-produced with Hub71' },
  { when: 'Paris · April 2026', what: 'The Odds · Paris Blockchain Week', note: 'Connect Lounge, the Louvre' },
  { when: 'Singapore · October 2026', what: 'Agentic Finance Summit · TOKEN2049 Week', note: 'With The Odds, co-located' },
  { when: 'Next · Hong Kong · 1 February 2027', what: 'Agentic Finance Hong Kong · Consensus Hong Kong', note: 'Summit and Founders and Funders Dinner', next: true },
];

export type SeriesBrand = {
  id: string;
  name: string;
  focus: string;
  summary: string;
  relationship: string;
  facts: string[];
  image: { src: string; alt: string };
  /** A YouTube film shown in place of the photo. */
  youtube?: { id: string; title: string; duration: string };
  href?: string;
  linkLabel?: string;
  /** The series' topics and the questions its rooms take on (Concept page, Tal 29 Nov 2026). */
  topics: string[];
  questions: string[];
};

/** The More & More event ecosystem. Related brands, not interchangeable ones. */
export const seriesBrands: SeriesBrand[] = [
  {
    id: 'agentic-finance',
    name: 'Agentic Finance',
    focus: 'AI agents in institutional finance',
    summary:
      'An invitation-only summit series for the institutions, capital allocators, regulators and builders deciding how AI agents enter trading, payments, custody and capital management.',
    relationship: 'The flagship series. Singapore 2026 was the first edition; Hong Kong opens 2027, during Consensus Hong Kong.',
    facts: ['Singapore · 8 October 2026 · 650+ attendees', 'Hong Kong · 1 February 2027 · up to 400 curated attendees', '2027 · Hong Kong, Dubai, Miami, Paris, Singapore'],
    image: { src: '/images/singapore-2026/agentic-capital-panel.webp', alt: 'The five-strong Agentic Capital panel on the Singapore stage' },
    href: '/events',
    linkLabel: 'See every edition',
    topics: ['Agentic payments', 'Agentic trading', 'Agentic banking', 'Wallets and custody', 'Identity and compliance', 'Agentic capital'],
    questions: [], // the six questions in src/data/program.ts
  },
  {
    id: 'the-odds',
    name: 'The Odds: Prediction Markets Live',
    focus: 'Prediction markets',
    summary:
      'A curated summit for the operators, exchanges, market makers, regulators and capital shaping prediction markets. A separate audience, with a separate programme.',
    relationship:
      'A sister brand. In Singapore it ran as a co-located second stage alongside Agentic Finance, on the same day at the same venue.',
    facts: ['Paris · Paris Blockchain Week 2026 · 200+ vetted attendees', 'Singapore · TOKEN2049 Week 2026 · co-located stage'],
    image: { src: '/images/more-and-more/the-odds-paris-room.jpg', alt: 'A full room at The Odds: Prediction Markets Summit, Paris Blockchain Week' },
    youtube: { id: 'O8voyGJqDLE', title: 'The Odds: Prediction Markets Live (2026, Paris, The Louvre)', duration: '1:39' },
    href: 'https://mnm.live/theodds/t2049singapore',
    linkLabel: 'Visit The Odds',
    // From The Odds' sessions in Paris and Singapore (src/data/sessions.ts).
    topics: ['Prediction markets', 'Sports markets', 'Regulation', 'Liquidity and market making', 'Wallets and custody', 'Oracles and resolution'],
    questions: ['Prediction markets: what are we actually regulating?', 'Thin books, big money: who brings the liquidity?', 'The market says yes: who says it is true?'],
  },
  {
    id: 'web2-to-web3',
    name: 'Web2 to Web3 Summit',
    focus: 'Institutional onboarding to Web3',
    summary:
      'A curated institutional programme in Abu Dhabi, produced with Hub71, where banks, payment leaders, regulators and VCs met the founders building the onboarding layer for institutional capital.',
    relationship:
      'Where the series’ relationships in the Gulf began. Agentic Finance is built by the same team, with the same institutional network.',
    facts: ['Abu Dhabi · 2025', '150 senior professionals', 'Speakers from Fireblocks, eToro, CertiK, Zengo, Nominis and CryptoLaw Partners'],
    image: { src: '/images/more-and-more/web2toweb3-session.webp', alt: 'A seated session at the Web2 to Web3 Summit in Abu Dhabi, produced by More & More' },
    youtube: { id: 'K7Bu0Pml6-8', title: 'Web2 to Web3 Conference: Official Recap (UAE)', duration: '0:56' },
    href: 'https://mnm.live/case-studies#web2-to-web3',
    linkLabel: 'Read the case study',
    // From our Chainwire releases of 1 Dec 2025 and 5 Jan 2026.
    topics: ['Institutional onboarding', 'Custody', 'Security', 'Trust', 'MENA adoption'],
    questions: ['What are the institutional rails to blockchain adoption across MENA?', 'Who secures custody and trust for institutional capital?'],
  },
];

export const faqGroups: FaqGroup[] = [
  {
    id: 'invitations',
    title: 'Invitations and registration',
    items: [
      {
        q: 'Who is Agentic Finance for?',
        a: 'Senior decision-makers: banks and financial institutions, sovereign, family-office and institutional capital, regulators, exchanges and market infrastructure, and the companies building agentic AI for finance.',
      },
      {
        q: 'Can anyone register?',
        a: 'No. Agentic Finance is invitation-only and there are no tickets. Every guest is selected. You can apply to attend, and each application is reviewed by the team. Submitting a request does not guarantee admission.',
        links: [{ label: 'How selection works', href: '/apply' }],
      },
      {
        q: 'How do I apply to attend Abu Dhabi?',
        a: 'Use any “Apply to attend” button. It takes you to the Abu Dhabi application on Luma, where the team reviews your seniority, institution and fit. You will hear back by email.',
        links: [{ label: 'Apply to attend', href: '/apply' }],
      },
      {
        q: 'I have received a personal invitation. What next?',
        a: 'Verify it on the invitation page with your code and the email address it was sent to, then complete your registration. Invitations are personal and cannot be transferred.',
        links: [{ label: 'Verify an invitation', href: 'https://mnm.live/agentic-finance-abu-dhabi/invitation' }],
      },
      {
        q: 'Can I bring a colleague?',
        a: 'Invitations cannot be transferred or shared. If a colleague should be in the room, ask them to apply to attend on their own.',
      },
    ],
  },
  {
    id: 'editions',
    title: 'Editions and locations',
    items: [
      {
        q: 'Where and when is the next edition?',
        a: 'The Summit is on Friday 4 December 2026, 14:00-18:00 GST, on Saadiyat Island, Abu Dhabi. The VIP Gala is a separate evening on Tuesday 8 December 2026, by personal invitation only.',
      },
      {
        q: 'What is the difference between the Summit and the VIP Gala?',
        a: 'The Summit is the main gathering of 500 hand-selected guests. The VIP Gala is a separate evening for approximately 200 invited senior leaders and strategic partners, with its own guest list. An invitation to one does not include the other.',
        links: [{ label: 'About the Gala', href: '/events/2026/abu-dhabi/gala' }],
      },
      {
        q: 'How do editions differ from one another?',
        a: 'Each edition is its own curated room, with a programme and guest list built for its city. The questions stay constant; the institutions, regulators and capital around them change. Singapore 2026 ran during TOKEN2049 week; Abu Dhabi is an independent gathering.',
      },
      {
        q: 'Which cities are planned for 2027?',
        a: 'Hong Kong, Dubai, Miami, Paris, and Singapore twice (Sibos week and TOKEN2049 week), each during a major industry week. Each event page carries its date.',
        links: [{ label: 'The 2027 series', href: '/events/2027' }],
      },
      {
        q: 'Was Singapore connected to TOKEN2049?',
        a: 'Agentic Finance Singapore was an official side event of TOKEN2049 Singapore, produced independently by More & More at Suntec City during TOKEN2049 week, with The Odds: Prediction Markets Live co-located on a second stage.',
      },
    ],
  },
  {
    id: 'speakers',
    title: 'Speakers',
    items: [
      {
        q: 'Can I nominate a speaker?',
        a: 'Yes, including yourself. Tell us who should be on stage and why. Every nomination is read; a nomination is not a confirmation, and the stage is curated.',
        links: [{ label: 'Nominate a speaker', href: '/speakers/nominate' }],
      },
      {
        q: 'Who is speaking in Abu Dhabi?',
        a: 'The Abu Dhabi programme is announced speaker by speaker, as each one confirms. Speakers from past editions are shown separately and are not confirmed for Abu Dhabi unless announced.',
        links: [{ label: 'Abu Dhabi speakers', href: '/events/2026/abu-dhabi/speakers' }],
      },
    ],
  },
  {
    id: 'partnerships',
    title: 'Partnerships',
    items: [
      {
        q: 'Can my company become a partner?',
        a: 'Yes. Abu Dhabi has no more than eight strategic partner positions, each built around a seat on stage, introductions arranged before the event and the VIP Gala. Start with the partnership form or book a call.',
        links: [{ label: 'Partner with us', href: '/partners/book-a-call' }],
      },
      {
        q: 'What does owning a category mean?',
        a: 'Each part of the agentic finance ecosystem, from trading and payments to wallets, compliance and capital, is a conversation we lead on stage. A category partner becomes the company associated with one of them: its session, its branding and the introductions around it. There are twelve categories but no more than eight positions, so not every category will have a partner.',
        links: [{ label: 'Partnership categories', href: '/about/concept#areas' }],
      },
      {
        q: 'What did partners receive in Singapore?',
        a: 'Title positioning, keynotes and panel seats, branded areas, main-stage branding, activations such as an F1 simulator, PR, photography, video and executive networking. The use cases show it partner by partner.',
        links: [{ label: 'Use cases', href: '/partners#achievements' }],
      },
      {
        q: 'Is there a price list?',
        a: 'No. Every partnership is shaped around the category and the introductions a company wants, so the conversation starts with a short call rather than a rate card.',
      },
    ],
  },
  {
    id: 'media',
    title: 'Media',
    items: [
      {
        q: 'How do I make a media enquiry?',
        a: 'Use the contact form and choose “Press and media”, or email the team directly. Logo files are available on the press page.',
        links: [{ label: 'Press and brand kit', href: '/about/press' }],
      },
    ],
  },
];
