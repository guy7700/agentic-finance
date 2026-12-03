/**
 * Categories and tags of the news desk (Tomer's article template and SEO brief, 2 Dec 2026).
 *
 * Every article has one category, from the five below. Its tags (8 to 10 per article) come from
 * TAGS, so a name is always spelled the same way: a post's JSON lists tag slugs, the site shows
 * these labels. A tag missing from the list still works (its label is made from the slug), but
 * add it here so the spelling is fixed.
 *
 * Category pages live at /live/news/category/<slug>/, tag pages at /live/news/tag/<slug>/.
 */

export type NewsCategory = {
  slug: string;
  label: string;
  /** One line for the category page, under its H1 (unique to the category). */
  description: string;
  /** The category page's meta description, 140 to 155 characters (Tomer's index brief: one per category). */
  metaDescription: string;
};

export const CATEGORIES = [
  {
    slug: 'payments-commerce',
    label: 'Payments & Commerce',
    description: 'AI agents that pay, shop and check out: cards, wallets, checkout and the merchants who accept them.',
    metaDescription:
      'Daily news on AI agents that pay, shop and check out: cards, wallets, agentic checkout and merchants. Each story with our summary and a link to the source.',
  },
  {
    slug: 'regulation-policy',
    label: 'Regulation & Policy',
    description: 'How regulators, central banks and industry groups set the rules for AI agents in finance.',
    metaDescription:
      'Daily news on how regulators, central banks and industry groups set the rules for AI agents in finance. Each story with our summary and the source.',
  },
  {
    slug: 'banking',
    label: 'Banking',
    description: 'Banks, card issuers and processors putting AI agents to work, and what it changes for them.',
    metaDescription:
      'Daily news on banks, card issuers and processors putting AI agents to work, and what it changes for them. Each story with our summary and the source.',
  },
  {
    slug: 'identity-trust',
    label: 'Identity & Trust',
    description: 'Verifying AI agents: know your agent, consent, authority and the trust layers behind them.',
    metaDescription:
      'Daily news on verifying AI agents: know your agent, consent, authority and the trust layers behind them. Each story with our summary and the source.',
  },
  {
    slug: 'markets-trading',
    label: 'Markets & Trading',
    description: 'AI agents in trading, investing, tokenised assets and capital markets.',
    metaDescription:
      'Daily news on AI agents in trading, investing, tokenised assets and capital markets. Each story with our summary, why it matters and a link to the source.',
  },
] as const satisfies readonly NewsCategory[];

export type NewsCategorySlug = (typeof CATEGORIES)[number]['slug'];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as NewsCategorySlug[];

export function getCategory(slug: string): NewsCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

/**
 * Posts written before categories existed, or by a publisher that leaves the field out, are
 * filed by their tags, first match wins.
 */
export const CATEGORY_BY_TAG: [string, NewsCategorySlug][] = [
  ['regulation', 'regulation-policy'],
  ['identity', 'identity-trust'],
  ['know-your-agent', 'identity-trust'],
  ['trading', 'markets-trading'],
  ['markets', 'markets-trading'],
  ['tokenisation', 'markets-trading'],
  ['prediction-markets', 'markets-trading'],
  ['banking', 'banking'],
];
export const DEFAULT_CATEGORY: NewsCategorySlug = 'payments-commerce';

/** Tag slug → label. Companies, products, countries and regions, regulators, topics. */
export const TAGS: Record<string, string> = {
  // Companies and organisations
  amazon: 'Amazon',
  'ant-international': 'Ant International',
  aws: 'AWS',
  axs: 'AXS',
  bny: 'BNY',
  cashfree: 'Cashfree',
  'emerging-payments-association-asia': 'Emerging Payments Association Asia',
  fis: 'FIS',
  'green-link-digital-bank': 'Green Link Digital Bank',
  hsbc: 'HSBC',
  'jp-morgan': 'J.P. Morgan',
  mastercard: 'Mastercard',
  meta: 'Meta',
  paypal: 'PayPal',
  shopify: 'Shopify',
  stripe: 'Stripe',
  'terminal-3': 'Terminal 3',
  visa: 'Visa',
  // Products and protocols
  'amazon-pay': 'Amazon Pay',
  'bedrock-agentcore': 'Bedrock AgentCore',
  chatgpt: 'ChatGPT',
  mpp: 'MPP',
  muse: 'Muse',
  'pathfin-ai': 'PathFin.ai',
  upi: 'UPI',
  'visa-intelligent-commerce': 'Visa Intelligent Commerce',
  x402: 'x402',
  // Countries and regions
  apec: 'APEC',
  asia: 'Asia',
  egypt: 'Egypt',
  india: 'India',
  singapore: 'Singapore',
  uk: 'UK',
  'united-states': 'United States',
  // Regulators and central banks
  'central-bank-of-egypt': 'Central Bank of Egypt',
  cma: 'CMA',
  fca: 'FCA',
  ico: 'ICO',
  mas: 'MAS',
  rbi: 'RBI',
  // Topics
  accountability: 'Accountability',
  'agentic-checkout': 'Agentic checkout',
  'agentic-commerce': 'Agentic commerce',
  'agentic-payments': 'Agentic payments',
  'ai-agents': 'AI agents',
  banking: 'Banking',
  'card-issuers': 'Card issuers',
  cards: 'Cards',
  chargebacks: 'Chargebacks',
  compliance: 'Compliance',
  consent: 'Consent',
  'consumer-duty': 'Consumer Duty',
  deposits: 'Deposits',
  ecommerce: 'E-commerce',
  fraud: 'Fraud',
  fx: 'FX',
  identity: 'Identity',
  'know-your-agent': 'Know your agent',
  liability: 'Liability',
  liquidity: 'Liquidity',
  'merchant-of-record': 'Merchant of record',
  merchants: 'Merchants',
  'money-market-funds': 'Money market funds',
  'on-chain-payments': 'On-chain payments',
  payments: 'Payments',
  'personal-ai-agents': 'Personal AI agents',
  refunds: 'Refunds',
  regulation: 'Regulation',
  'regulatory-sandbox': 'Regulatory sandbox',
  security: 'Security',
  'senior-managers-regime': 'Senior Managers regime',
  'shopping-agents': 'Shopping agents',
  'spend-limits': 'Spend limits',
  stablecoins: 'Stablecoins',
  tokenisation: 'Tokenisation',
  trading: 'Trading',
  'tokenised-deposits': 'Tokenised deposits',
  treasury: 'Treasury',
  'virtual-cards': 'Virtual cards',
  wallets: 'Wallets',
};

/** The tag's label; one not in TAGS is spelled from its slug ("agent-payments" → "Agent payments"). */
export function tagLabel(slug: string): string {
  if (TAGS[slug]) return TAGS[slug];
  const words = slug.split('-').join(' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Tag pages with fewer articles than this are kept out of search (noindex, follow). */
export const TAG_INDEX_MIN = 3;

/** The news index's title tag and meta description (Tomer's index brief, 2 Dec 2026). */
export const NEWS_INDEX_TITLE = 'Agentic Finance News: AI Agents in Payments & Banking';
export const NEWS_INDEX_DESCRIPTION =
  'Daily news on AI agents in finance: payments, banking, regulation and markets. Each story with a summary, why it matters and a link to the source.';
/** The line under the index's H1. */
export const NEWS_INDEX_INTRO = 'AI agents in payments, banking, regulation and markets. Every story with a summary, why it matters and a link to the source.';
