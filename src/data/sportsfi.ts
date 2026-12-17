import { landingFaqs, type LandingFaq } from './event-landing';
import { contextDates, eventDate, eventPlan, type Upcoming2027 } from './upcoming-2027';

/**
 * The Odds Miami: SportsFi. The one Miami site (Tal, 16 Dec 2026: no separate Agentic Finance
 * Miami). Concept, sectors and audience are from the "The Odds Miami SportsFi" draft. Every
 * figure in `whyStats` links to the page it was read on (17 Dec 2026).
 * The cards use our own photos of The Odds in Paris (Guy, 17 Dec 2026); the racing and city photos
 * in /images/miami are the page's backgrounds.
 */
export const sectors = [
  {
    name: 'Prediction markets and sports betting',
    image: { src: '/images/the-odds-paris/exchange-panel.webp', alt: 'A panel of exchange leaders on prediction markets at The Odds in Paris', position: '50% 40%' },
    body: 'Regulated and onchain markets, liquidity, and where the next billion in volume comes from.',
  },
  {
    name: 'Tokenized sports and RWA',
    image: { src: '/images/the-odds-paris/etoro-zengo-panel.webp', alt: 'The eToro and Zengo conversation on stage at The Odds in Paris', position: '50% 10%' },
    body: 'Fan tokens, club and player assets, onchain ticketing and revenue shares.',
  },
  {
    name: 'Clubs, leagues and media rights',
    image: { src: '/images/the-odds-paris/handshake.webp', alt: 'Two guests shaking hands in Paris', position: '50% 40%' },
    body: 'Team ownership, private capital, sponsorship and broadcast rights as financial products.',
  },
  {
    name: 'AI agents in sports markets',
    image: { src: '/images/the-odds-paris/builders-panel.webp', alt: 'A full room watching the builders panel at The Odds in Paris', position: '50% 60%' },
    body: 'Autonomous trading, agent payments and the guardrails regulators ask for.',
  },
  {
    name: 'Law, licensing and insurance',
    image: { src: '/images/the-odds-paris/regulation-panel.webp', alt: 'The panel “Can you regulate the future?” at The Odds in Paris', position: '50% 50%' },
    body: 'US state rules, sports law, event and athlete cover, and who carries the risk.',
  },
  {
    name: 'Data, oracles and integrity',
    image: { src: '/images/the-odds-paris/keynote-screen.webp', alt: 'The opening talk at The Odds in Paris', position: '50% 40%' },
    body: 'Who settles a market, how results are verified, and how leagues protect the game.',
  },
];

export const sportsAudience = [
  'Leagues, clubs and federations',
  'Prediction market and betting platforms',
  'Funds and institutional capital',
  'Regulators, sports lawyers and insurers',
  'Builders of tokenization and agentic AI',
];

export const whyStats = [
  {
    figure: '$53B',
    body: 'traded on Kalshi and Polymarket in July 2026, up from $26B in May. Most of the rise came from sports.',
    source: 'Pew Research Center, September 2026',
    href: 'https://www.pewresearch.org/short-reads/2026/09/23/prediction-markets-trading-volume-doubled-between-may-and-july-largely-driven-by-sports/',
  },
  {
    figure: '10%',
    body: 'of an NFL team can be held by approved private equity funds, after a vote of the league’s owners.',
    source: 'NFL, August 2024',
    href: 'https://www.nfl.com/news/nfl-owners-vote-to-allow-private-equity-funds-to-buy-stakes-in-teams',
  },
  {
    figure: '2',
    body: 'official prediction market partners named by the NHL: Kalshi and Polymarket, on multiyear deals.',
    source: 'NHL, October 2025',
    href: 'https://www.nhl.com/news/nhl-announces-landmark-multiyear-partnerships-with-kalshi-polymarket',
  },
];

type PredictionBase = {
  platform: string;
  topic: string;
  /** The question in our own words. */
  question: string;
  href: string;
  /** The day the answer is known. The site rebuilds daily and drops the card after it. */
  until: string;
};

/** Where a card's odds come from. The first two are the platform's official embed. */
export type OddsSource =
  | { kind: 'polymarket'; event: string; market: string }
  | { kind: 'limitless'; slug: string }
  | { kind: 'hyperliquid'; outcomes: [id: number, name: string][] }
  | { kind: 'rain'; id: string }
  | { kind: 'myriad'; slug: string }
  /** `names` corrects a spelling in the market itself. */
  | { kind: 'manifold'; slug: string; names?: Record<string, string> };

export type OddsPrediction = PredictionBase & { source: OddsSource };
export type LinkedPrediction = PredictionBase;

/**
 * The strip at the foot of the hero (Guy, 17 Dec 2026): the odds are on the card wherever the
 * platform allows it, and a click opens that prediction on its own site.
 *
 * Polymarket and Limitless: official embeds only. Rain, Myriad and Hyperliquid: their open public
 * feeds, read by the visitor's browser. Rain's developer page invites dashboards. Manifold: its
 * public API, approved in writing on 17 Dec 2026; keep the play money note.
 */
const oddsPredictions: OddsPrediction[] = [
  { platform: 'Manifold', topic: 'Formula 1 · play money', question: 'Who will be the 2027 F1 drivers’ champion?', href: 'https://manifold.markets/PhillipThode/who-will-win-the-2027-formula-1-dri', until: '2027-12-05', source: { kind: 'manifold', slug: 'who-will-win-the-2027-formula-1-dri', names: { 'George Russel': 'George Russell' } } },
  { platform: 'Polymarket', topic: 'Basketball', question: 'Who will win the 2027 NBA Finals?', href: 'https://polymarket.com/event/nba-2027-champion', until: '2027-06-20', source: { kind: 'polymarket', event: 'nba-2027-champion', market: 'will-san-antonio-spurs-win-the-2027-nba-finals' } },
  { platform: 'Hyperliquid', topic: 'Soccer', question: 'Who will win the 2026/27 Premier League?', href: 'https://app.hyperliquid.xyz/outcomes/out:20262027-english-premier-league-winner-arsenal-yes', until: '2027-05-30', source: { kind: 'hyperliquid', outcomes: [[1473, 'Arsenal'], [1474, 'Manchester City'], [1475, 'Liverpool'], [1476, 'Chelsea'], [1477, 'Manchester United'], [1478, 'Tottenham Hotspur']] } },
  { platform: 'Rain', topic: 'Soccer', question: 'Who will win the 2027 Champions League?', href: 'https://www.rain.trade/2027-uefa-champions-league-winner-6a8189b1849b6fb38bb5d3cd', until: '2027-06-05', source: { kind: 'rain', id: '6a8189b1849b6fb38bb5d3cd' } },
  { platform: 'Manifold', topic: 'Formula 1 · play money', question: 'Which F1 drivers will win a Grand Prix in 2027?', href: 'https://manifold.markets/Jack1/which-f1-drivers-will-win-a-grand-p-hASZlL8QS0', until: '2027-12-05', source: { kind: 'manifold', slug: 'which-f1-drivers-will-win-a-grand-p-hASZlL8QS0' } },
  { platform: 'Limitless', topic: 'Soccer', question: 'Who will be relegated from the Premier League?', href: 'https://limitless.exchange/markets/epl-relegation-1790108498796', until: '2027-05-30', source: { kind: 'limitless', slug: 'epl-relegation-1790108498796' } },
  { platform: 'Polymarket', topic: 'American football', question: 'Who will win the 2027 NFL championship?', href: 'https://polymarket.com/event/pro-football-2027-champion-20260729185915366', until: '2027-02-14', source: { kind: 'polymarket', event: 'pro-football-2027-champion-20260729185915366', market: 'will-the-san-francisco-49ers-win-the-2027-nfl-league-championship' } },
  { platform: 'Hyperliquid', topic: 'Soccer', question: 'Who will be champions of Europe in 2027?', href: 'https://app.hyperliquid.xyz/outcomes/out:20262027-uefa-champions-league-winner-barcelona-yes', until: '2027-06-05', source: { kind: 'hyperliquid', outcomes: [[1480, 'Barcelona'], [1481, 'Arsenal'], [1482, 'Bayern Munich'], [1483, 'Real Madrid'], [1484, 'Manchester City'], [1485, 'Paris Saint-Germain']] } },
  { platform: 'Myriad', topic: 'Finance', question: 'How much gold will it take to buy one Bitcoin next?', href: 'https://myriad.markets/markets/how-much-gold-will-it-take-to-buy-one-bitcoin-next-e469154d-aa2c-4ccc-8ceb-2e2158f3e18d', until: '2027-12-31', source: { kind: 'myriad', slug: 'how-much-gold-will-it-take-to-buy-one-bitcoin-next-e469154d-aa2c-4ccc-8ceb-2e2158f3e18d' } },
  { platform: 'Rain', topic: 'Soccer', question: 'Who will be the Champions League’s top scorer?', href: 'https://www.rain.trade/2027-champions-league-golden-boot-winner-6afc0e3a2915a19193c0930f', until: '2027-06-05', source: { kind: 'rain', id: '6afc0e3a2915a19193c0930f' } },
  { platform: 'Polymarket', topic: 'Ice hockey', question: 'Who will win the 2027 Stanley Cup?', href: 'https://polymarket.com/event/nhl-2027-champion-20260612185656162', until: '2027-06-20', source: { kind: 'polymarket', event: 'nhl-2027-champion-20260612185656162', market: 'will-the-carolina-hurricanes-be-named-the-2026-27-nhl-stanley-cup-champion-20260612185657077' } },
  { platform: 'Hyperliquid', topic: 'Basketball', question: 'Who will be the 2027 NBA champion?', href: 'https://app.hyperliquid.xyz/outcomes/out:20262027-nba-winner-san-antonio-spurs-yes', until: '2027-06-20', source: { kind: 'hyperliquid', outcomes: [[11492, 'Oklahoma City Thunder'], [11493, 'San Antonio Spurs'], [11494, 'New York Knicks'], [11495, 'Philadelphia 76ers'], [11496, 'Minnesota Timberwolves'], [11497, 'Boston Celtics'], [11498, 'Miami Heat'], [11499, 'Cleveland Cavaliers']] } },
  { platform: 'Rain', topic: 'Ice hockey', question: 'Will a Canadian team win the 2027 Stanley Cup?', href: 'https://www.rain.trade/will-a-canadian-team-win-the-2027-stanley-cup-6a748fa3e242556b9021f6a4', until: '2027-06-20', source: { kind: 'rain', id: '6a748fa3e242556b9021f6a4' } },
  { platform: 'Polymarket', topic: 'Soccer', question: 'Who will win the 2026/27 Premier League?', href: 'https://polymarket.com/event/epl-2027-champion-20260701200428749', until: '2027-05-30', source: { kind: 'polymarket', event: 'epl-2027-champion-20260701200428749', market: 'will-arsenal-win-the-2026-27-english-premier-league-epl-championship-20260701200428750' } },
];

/**
 * Links only, no odds, because the platform's terms restrict showing them: Kalshi (Data Terms of
 * Use), Gemini (Market Data Agreement), Opinion (no redistribution)
 * and Predict.fun (no data extraction). Move one up once the platform agrees in writing.
 */
const linkedPredictions: LinkedPrediction[] = [
  { platform: 'Kalshi', topic: 'Formula 1', question: 'Who will be the 2027 F1 drivers’ champion?', href: 'https://kalshi.com/markets/kxf1/f1-drivers-championship/kxf1-27', until: '2027-12-05' },
  { platform: 'Gemini', topic: 'Golf', question: 'Who will win the 2027 Ryder Cup?', href: 'https://www.gemini.com/predictions/RYDERCUP27/2027-ryder-cup-winner', until: '2027-09-19' },
  { platform: 'Predict.fun', topic: 'Basketball', question: 'Who will be the 2027 NBA champion?', href: 'https://predict.fun/market/nba-2027-champion', until: '2027-06-20' },
  { platform: 'Opinion', topic: 'American football', question: 'Who will be the 2027 pro football champion?', href: 'https://app.opinion.trade/market/pro-football-2027-champion', until: '2027-02-14' },
  { platform: 'Kalshi', topic: 'Formula 1', question: 'Who will win the 2027 F1 constructors’ championship?', href: 'https://kalshi.com/markets/kxf1constructors/f1-constructors-championship/kxf1constructors-27', until: '2027-12-05' },
  { platform: 'Opinion', topic: 'Soccer', question: 'Who will be the 2027 Premier League champion?', href: 'https://app.opinion.trade/market/epl-2027-champion', until: '2027-05-30' },
];

/** The predictions still open on the day of the build. */
export function openPredictions(today = new Date().toISOString().slice(0, 10)) {
  const open = (p: PredictionBase) => p.until >= today;
  return { withOdds: oddsPredictions.filter(open), linked: linkedPredictions.filter(open) };
}

/** Companies at The Odds in Paris and on The Odds stage in Singapore, then partners of our other events. */
export const sportsStripLogos = [
  'limitless', 'kalshi', 'etoro', 'crypto-com', 'coinbase', 'zengo', 'gate', 'consensys', 'trm-labs', 'redstone', 'kleros',
  'mme', 'ultramarkets', 'n-exchange', 'dlt-law', 'the-block', 'sumsub', 'lava', 'marketacross', 'fireblocks', 'alpaca', 'pantera',
];

/** Past speakers of The Odds, the sports panel in Singapore first. */
export const sportsSpeakerSlugs = [
  'michael-adams', 'cj-hetherington', 'ouriel-ohayon', 'yoni-assia', 'stephen-humenik', 'kwon-park', 'ari-redbord', 'emmanuel-njoku',
];

/** The sports panel on The Odds stage in Singapore (sessions.ts). */
export const sportsSessionId = 'odds-1500';

export function sportsPlan(e: Upcoming2027) {
  const images = [
    { src: '/images/the-odds-paris/summit-audience.webp', alt: 'The audience facing the speaker at The Odds in Paris', position: '50% 60%' },
    { src: '/images/the-odds-paris/guests-laughing.webp', alt: 'Two guests laughing at The Odds in Paris', position: '50% 35%' },
    { src: '/images/the-odds-paris/networking-floor.webp', alt: 'Guests talking between sessions at The Odds in Paris', position: '50% 60%' },
  ];
  return eventPlan(e).map((p, i) => ({
    ...p,
    image: images[i],
    body: i === 0 ? 'Keynotes, panels and curated discussions across the six sectors, with private rooms for business meetings.' : p.body,
  }));
}

export function sportsFaqs(e: Upcoming2027): LandingFaq[] {
  const own: Record<string, string> = {
    who: 'Senior decision-makers in sports and finance: leagues, clubs and federations, prediction market and betting platforms, funds, regulators, sports lawyers and insurers, and the builders of tokenization and agentic AI.',
    where: `${eventDate(e).long}, ${eventDate(e).time}, in ${e.city}. It is the day after the Miami Grand Prix and the day before Consensus Miami, which runs ${contextDates(e)}. The venue is shared with registered guests.`,
  };
  const faqs = landingFaqs(e).map((f) => ({ ...f, a: own[f.id] ?? f.a }));
  faqs.splice(
    5,
    0,
    {
      id: 'agentic-finance',
      q: 'Is there an Agentic Finance event in Miami?',
      a: 'It is part of this one. AI agents have their own sector in the programme, for the banks, exchanges, regulators and builders who follow Agentic Finance.',
    },
    {
      id: 'affiliation',
      q: 'Is it connected to Formula 1 or to the predictions shown here?',
      a: 'No. It is not affiliated with any racing series, league or team. The predictions open on each platform’s own site. They are information, not advice, and a listing does not mean the platform is a partner.',
    },
  );
  return faqs;
}
