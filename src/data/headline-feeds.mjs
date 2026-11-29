// Headlines: the public RSS/Atom feeds behind /live/headlines (Guy, 29 Nov 2026).
//
// To add a source, add one entry here; to remove one, delete it (or set `enabled: false`).
// `topics` are the topics every item from the source gets; keywords below can add more.
// Only the headline, a short excerpt, the source, the date and a link are shown, never the article.
// Read by scripts/fetch-headlines.mjs (run before every build) and by the page.

/** @typedef {'crypto' | 'ai' | 'agentic'} HeadlineTopic */

/** @type {{ id: string; name: string; url: string; site: string; topics: HeadlineTopic[]; enabled?: boolean; note?: string }[]} */
export const headlineFeeds = [
  { id: 'coindesk', name: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/', site: 'https://www.coindesk.com', topics: ['crypto'] },
  { id: 'cointelegraph', name: 'Cointelegraph', url: 'https://cointelegraph.com/rss', site: 'https://cointelegraph.com', topics: ['crypto'] },
  { id: 'decrypt', name: 'Decrypt', url: 'https://decrypt.co/feed', site: 'https://decrypt.co', topics: ['crypto'] },
  { id: 'bitcoin-magazine', name: 'Bitcoin Magazine', url: 'https://bitcoinmagazine.com/.rss/full/', site: 'https://bitcoinmagazine.com', topics: ['crypto'] },
  {
    id: 'blockworks',
    name: 'Blockworks',
    url: 'https://blockworks.co/feed',
    site: 'https://blockworks.co',
    topics: ['crypto'],
    enabled: false,
    note: 'The feed answers, but its newest item is from 7 January 2026 (checked 29 Nov 2026).',
  },
  { id: 'the-block', name: 'The Block', url: 'https://www.theblock.co/rss.xml', site: 'https://www.theblock.co', topics: ['crypto'] },
  { id: 'cryptoslate', name: 'CryptoSlate', url: 'https://cryptoslate.com/feed/', site: 'https://cryptoslate.com', topics: ['crypto'] },
  { id: 'techcrunch-ai', name: 'TechCrunch', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', site: 'https://techcrunch.com', topics: ['ai'] },
  {
    id: 'venturebeat-ai',
    name: 'VentureBeat',
    url: 'https://venturebeat.com/category/ai/feed/',
    site: 'https://venturebeat.com',
    topics: ['ai'],
    enabled: false,
    note: 'Answers automated requests with 429 Too Many Requests (checked 29 Nov 2026).',
  },
];

/**
 * Topic keywords, matched as whole words in the headline and excerpt (case-insensitive). An item is
 * "Agentic finance" when it names agentic AI outright, or mentions agents together with a finance word.
 */
export const headlineAgentic = {
  strong: ['agentic', 'ai agent', 'ai agents', 'autonomous agent', 'autonomous agents', 'agent-to-agent', 'x402', 'agent payments', 'agentic commerce'],
  weak: ['agent', 'agents', 'autonomous'],
  finance: ['payment', 'payments', 'pay', 'bank', 'banks', 'banking', 'trading', 'trader', 'wallet', 'wallets', 'stablecoin', 'stablecoins', 'finance', 'financial', 'fintech', 'commerce', 'checkout', 'onchain', 'on-chain', 'defi', 'crypto', 'money', 'card', 'cards', 'credit'],
};

export const headlineTopicKeywords = {
  ai: ['ai', 'artificial intelligence', 'llm', 'openai', 'anthropic', 'chatgpt', 'gemini', 'machine learning', 'nvidia'],
  crypto: ['crypto', 'bitcoin', 'ethereum', 'stablecoin', 'stablecoins', 'onchain', 'on-chain', 'blockchain', 'token', 'tokenized', 'tokenised', 'defi', 'solana'],
};

/** The topic tabs on the page, in order. */
export const headlineTopics = [
  { id: 'agentic', label: 'Agentic finance' },
  { id: 'crypto', label: 'Crypto' },
  { id: 'ai', label: 'AI' },
];

export const HEADLINES_MAX = 50; // items kept in total
export const HEADLINES_PER_SOURCE = 12; // so no single outlet fills the page
export const HEADLINES_RESERVED = { agentic: 15, ai: 12 }; // kept first, so these tabs are never empty while crypto news is busy
export const HEADLINE_EXCERPT_MAX = 200; // characters
