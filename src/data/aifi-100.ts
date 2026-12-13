/**
 * AiFi 100, provisional December 2026 edition (released 10 Dec 2026). Generated from the published
 * AiFi_100.xlsx workbook (Index tab), which is not published on the site; do not edit by hand.
 * Scores are out of 10, unrounded: the page rounds to one decimal, as the directory does.
 * tie: known event relationship with Agentic Finance or its producer (workbook "AF link"); null = unconfirmed.
 */
export type AifiRow = { rank: number; company: string; aifi: number; mps: number; dri: number; confidence: 'High' | 'Medium' | 'Low'; role: string; hq: string; tie: string | null };

export const aifiFunctions = [
  {
    "name": "Inform",
    "roles": [
      "Models & reasoning",
      "Compute & runtime",
      "Data & intelligence"
    ]
  },
  {
    "name": "Coordinate",
    "roles": [
      "Tools & orchestration",
      "Enterprise workflows",
      "Industry operations"
    ]
  },
  {
    "name": "Authorize",
    "roles": [
      "Identity & delegation",
      "Runtime security",
      "Risk & compliance"
    ]
  },
  {
    "name": "Decide",
    "roles": [
      "Shopping & service",
      "Banking & treasury",
      "Trading & allocation"
    ]
  },
  {
    "name": "Settle",
    "roles": [
      "Checkout & acquiring",
      "Wallets & custody",
      "Networks & settlement"
    ]
  }
] as const;

export const aifi100: AifiRow[] = [
  {"rank": 1, "company": "Amazon (AWS)", "aifi": 9.55, "mps": 10.0, "dri": 9.25, "confidence": "High", "role": "Compute & runtime", "hq": "Seattle, US", "tie": "Event"},
  {"rank": 2, "company": "Coinbase", "aifi": 9.15, "mps": 9.0, "dri": 9.25, "confidence": "High", "role": "Wallets & custody", "hq": "New York, US", "tie": "Event"},
  {"rank": 3, "company": "Visa", "aifi": 8.8, "mps": 10.0, "dri": 8.0, "confidence": "High", "role": "Networks & settlement", "hq": "San Francisco, US", "tie": "Event"},
  {"rank": 4, "company": "Alphabet (Google)", "aifi": 8.75, "mps": 8.0, "dri": 9.25, "confidence": "High", "role": "Models & reasoning", "hq": "Mountain View, US", "tie": null},
  {"rank": 5, "company": "OpenAI", "aifi": 8.75, "mps": 8.0, "dri": 9.25, "confidence": "High", "role": "Shopping & service", "hq": "San Francisco, US", "tie": null},
  {"rank": 6, "company": "PayPal", "aifi": 8.75, "mps": 8.0, "dri": 9.25, "confidence": "High", "role": "Checkout & acquiring", "hq": "San Jose, US", "tie": null},
  {"rank": 7, "company": "Stripe", "aifi": 8.75, "mps": 8.0, "dri": 9.25, "confidence": "High", "role": "Checkout & acquiring", "hq": "San Francisco, US / Dublin, IE", "tie": null},
  {"rank": 8, "company": "Crossmint", "aifi": 8.65, "mps": 10.0, "dri": 7.75, "confidence": "High", "role": "Wallets & custody", "hq": "New York, US", "tie": null},
  {"rank": 9, "company": "Fireblocks", "aifi": 8.65, "mps": 10.0, "dri": 7.75, "confidence": "High", "role": "Wallets & custody", "hq": "New York, US", "tie": "Event"},
  {"rank": 10, "company": "Mastercard", "aifi": 8.4, "mps": 9.0, "dri": 8.0, "confidence": "High", "role": "Networks & settlement", "hq": "Purchase, US", "tie": null},
  {"rank": 11, "company": "JPMorgan Chase", "aifi": 8.35, "mps": 10.0, "dri": 7.25, "confidence": "High", "role": "Banking & treasury", "hq": "New York, US", "tie": null},
  {"rank": 12, "company": "American Express", "aifi": 8.0, "mps": 8.0, "dri": 8.0, "confidence": "High", "role": "Networks & settlement", "hq": "New York, US", "tie": null},
  {"rank": 13, "company": "Shopify", "aifi": 7.95, "mps": 6.0, "dri": 9.25, "confidence": "High", "role": "Checkout & acquiring", "hq": "Ottawa, CA", "tie": null},
  {"rank": 14, "company": "Cloudflare", "aifi": 7.85, "mps": 8.0, "dri": 7.75, "confidence": "Medium", "role": "Wallets & custody", "hq": "San Francisco, US", "tie": null},
  {"rank": 15, "company": "Microsoft", "aifi": 7.85, "mps": 8.0, "dri": 7.75, "confidence": "High", "role": "Tools & orchestration", "hq": "Redmond, US", "tie": "Event"},
  {"rank": 16, "company": "Tempo", "aifi": 7.55, "mps": 5.0, "dri": 9.25, "confidence": "Medium", "role": "Networks & settlement", "hq": "San Francisco, US", "tie": null},
  {"rank": 17, "company": "Robinhood", "aifi": 7.55, "mps": 8.0, "dri": 7.25, "confidence": "High", "role": "Trading & allocation", "hq": "Menlo Park, US", "tie": null},
  {"rank": 18, "company": "Salesforce", "aifi": 7.55, "mps": 8.0, "dri": 7.25, "confidence": "High", "role": "Enterprise workflows", "hq": "San Francisco, US", "tie": null},
  {"rank": 19, "company": "eToro", "aifi": 7.5, "mps": 9.0, "dri": 6.5, "confidence": "High", "role": "Trading & allocation", "hq": "Bnei Brak, IL", "tie": "Title partner"},
  {"rank": 20, "company": "Payman AI", "aifi": 7.5, "mps": 9.0, "dri": 6.5, "confidence": "Medium", "role": "Wallets & custody", "hq": "San Francisco, US", "tie": null},
  {"rank": 21, "company": "Alpaca", "aifi": 7.45, "mps": 7.0, "dri": 7.75, "confidence": "High", "role": "Trading & allocation", "hq": "San Mateo, US", "tie": "Event"},
  {"rank": 22, "company": "Circle", "aifi": 7.45, "mps": 7.0, "dri": 7.75, "confidence": "Medium", "role": "Networks & settlement", "hq": "New York, US", "tie": null},
  {"rank": 23, "company": "BILL", "aifi": 7.15, "mps": 7.0, "dri": 7.25, "confidence": "High", "role": "Checkout & acquiring", "hq": "San Jose, US", "tie": null},
  {"rank": 24, "company": "Ripple", "aifi": 7.1, "mps": 8.0, "dri": 6.5, "confidence": "Medium", "role": "Banking & treasury", "hq": "San Francisco, US", "tie": null},
  {"rank": 25, "company": "Anthropic", "aifi": 7.05, "mps": 6.0, "dri": 7.75, "confidence": "Medium", "role": "Models & reasoning", "hq": "San Francisco, US", "tie": null},
  {"rank": 26, "company": "Checkout.com", "aifi": 7.05, "mps": 6.0, "dri": 7.75, "confidence": "Medium", "role": "Checkout & acquiring", "hq": "London, UK", "tie": null},
  {"rank": 27, "company": "LangChain", "aifi": 6.95, "mps": 8.0, "dri": 6.25, "confidence": "High", "role": "Tools & orchestration", "hq": "San Francisco, US", "tie": null},
  {"rank": 28, "company": "Okta", "aifi": 6.95, "mps": 8.0, "dri": 6.25, "confidence": "Medium", "role": "Identity & delegation", "hq": "San Francisco, US", "tie": null},
  {"rank": 29, "company": "Ping Identity", "aifi": 6.95, "mps": 8.0, "dri": 6.25, "confidence": "Medium", "role": "Identity & delegation", "hq": "Denver, US", "tie": null},
  {"rank": 30, "company": "ServiceNow", "aifi": 6.7, "mps": 7.0, "dri": 6.5, "confidence": "High", "role": "Enterprise workflows", "hq": "Santa Clara, US", "tie": null},
  {"rank": 31, "company": "Polygon Labs", "aifi": 6.65, "mps": 5.0, "dri": 7.75, "confidence": "Medium", "role": "Networks & settlement", "hq": "Remote / Global", "tie": "Event"},
  {"rank": 32, "company": "CrewAI", "aifi": 6.65, "mps": 5.0, "dri": 7.75, "confidence": "Medium", "role": "Tools & orchestration", "hq": "San Francisco, US", "tie": null},
  {"rank": 33, "company": "LSEG", "aifi": 6.65, "mps": 5.0, "dri": 7.75, "confidence": "Medium", "role": "Data & intelligence", "hq": "London, UK", "tie": null},
  {"rank": 34, "company": "Adyen", "aifi": 6.3, "mps": 6.0, "dri": 6.5, "confidence": "Medium", "role": "Checkout & acquiring", "hq": "Amsterdam, NL", "tie": null},
  {"rank": 35, "company": "Nekuda", "aifi": 6.3, "mps": 6.0, "dri": 6.5, "confidence": "Low", "role": "Wallets & custody", "hq": "New York, US", "tie": null},
  {"rank": 36, "company": "Norm Ai", "aifi": 6.3, "mps": 6.0, "dri": 6.5, "confidence": "Low", "role": "Risk & compliance", "hq": "New York, US", "tie": null},
  {"rank": 37, "company": "Plaid", "aifi": 6.3, "mps": 6.0, "dri": 6.5, "confidence": "Medium", "role": "Identity & delegation", "hq": "San Francisco, US", "tie": null},
  {"rank": 38, "company": "Nebius (Tavily)", "aifi": 6.25, "mps": 4.0, "dri": 7.75, "confidence": "High", "role": "Data & intelligence", "hq": "Amsterdam, NL", "tie": null},
  {"rank": 39, "company": "BNY", "aifi": 6.25, "mps": 7.0, "dri": 5.75, "confidence": "High", "role": "Banking & treasury", "hq": "New York, US", "tie": null},
  {"rank": 40, "company": "Polymarket", "aifi": 6.2, "mps": 5.0, "dri": 7.0, "confidence": "Low", "role": "Trading & allocation", "hq": "New York, US", "tie": "Event"},
  {"rank": 41, "company": "Persona", "aifi": 6.2, "mps": 8.0, "dri": 5.0, "confidence": "Medium", "role": "Identity & delegation", "hq": "San Francisco, US", "tie": null},
  {"rank": 42, "company": "Chainlink Labs", "aifi": 6.15, "mps": 6.0, "dri": 6.25, "confidence": "Medium", "role": "Data & intelligence", "hq": "Distributed", "tie": "Event"},
  {"rank": 43, "company": "NVIDIA", "aifi": 6.15, "mps": 6.0, "dri": 6.25, "confidence": "Medium", "role": "Compute & runtime", "hq": "Santa Clara, US", "tie": null},
  {"rank": 44, "company": "Vercel", "aifi": 6.15, "mps": 6.0, "dri": 6.25, "confidence": "Medium", "role": "Tools & orchestration", "hq": "San Francisco, US", "tie": null},
  {"rank": 45, "company": "Zapier", "aifi": 6.15, "mps": 6.0, "dri": 6.25, "confidence": "Medium", "role": "Tools & orchestration", "hq": "Distributed, US", "tie": null},
  {"rank": 46, "company": "Decagon", "aifi": 5.9, "mps": 5.0, "dri": 6.5, "confidence": "Medium", "role": "Shopping & service", "hq": "San Francisco, US", "tie": null},
  {"rank": 47, "company": "Fiserv", "aifi": 5.9, "mps": 5.0, "dri": 6.5, "confidence": "Low", "role": "Checkout & acquiring", "hq": "Milwaukee, US", "tie": null},
  {"rank": 48, "company": "Intuit", "aifi": 5.9, "mps": 5.0, "dri": 6.5, "confidence": "Medium", "role": "Enterprise workflows", "hq": "Mountain View, US", "tie": null},
  {"rank": 49, "company": "Sierra", "aifi": 5.9, "mps": 5.0, "dri": 6.5, "confidence": "Medium", "role": "Shopping & service", "hq": "San Francisco, US", "tie": null},
  {"rank": 50, "company": "Interactive Brokers", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Low", "role": "Trading & allocation", "hq": "Greenwich, US", "tie": null},
  {"rank": 51, "company": "Kalshi", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Medium", "role": "Trading & allocation", "hq": "New York, US", "tie": "Event"},
  {"rank": 52, "company": "Paxos", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Low", "role": "Networks & settlement", "hq": "New York, US", "tie": null},
  {"rank": 53, "company": "Credo AI", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Medium", "role": "Risk & compliance", "hq": "San Francisco, US", "tie": null},
  {"rank": 54, "company": "IBM", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Medium", "role": "Enterprise workflows", "hq": "Armonk, US", "tie": null},
  {"rank": 55, "company": "Palantir", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Medium", "role": "Enterprise workflows", "hq": "Aventura, US", "tie": null},
  {"rank": 56, "company": "Palo Alto Networks", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Medium", "role": "Runtime security", "hq": "Santa Clara, US", "tie": null},
  {"rank": 57, "company": "UiPath", "aifi": 5.8, "mps": 7.0, "dri": 5.0, "confidence": "Medium", "role": "Enterprise workflows", "hq": "New York, US", "tie": null},
  {"rank": 58, "company": "S&P Global", "aifi": 5.75, "mps": 5.0, "dri": 6.25, "confidence": "Medium", "role": "Data & intelligence", "hq": "New York, US", "tie": null},
  {"rank": 59, "company": "TRM Labs", "aifi": 5.75, "mps": 5.0, "dri": 6.25, "confidence": "Medium", "role": "Risk & compliance", "hq": "San Francisco, US", "tie": "Event"},
  {"rank": 60, "company": "Tools for Humanity", "aifi": 5.7, "mps": 6.0, "dri": 5.5, "confidence": "Medium", "role": "Identity & delegation", "hq": "San Francisco, US", "tie": null},
  {"rank": 61, "company": "DBS Bank", "aifi": 5.6, "mps": 5.0, "dri": 6.0, "confidence": "High", "role": "Banking & treasury", "hq": "Singapore, SG", "tie": null},
  {"rank": 62, "company": "Nansen", "aifi": 5.55, "mps": 6.0, "dri": 5.25, "confidence": "Medium", "role": "Trading & allocation", "hq": "Singapore, SG", "tie": null},
  {"rank": 63, "company": "FedEx", "aifi": 5.5, "mps": 4.0, "dri": 6.5, "confidence": "Medium", "role": "Industry operations", "hq": "Memphis, US", "tie": null},
  {"rank": 64, "company": "Perplexity", "aifi": 5.5, "mps": 4.0, "dri": 6.5, "confidence": "Medium", "role": "Shopping & service", "hq": "San Francisco, US", "tie": null},
  {"rank": 65, "company": "Together AI", "aifi": 5.5, "mps": 4.0, "dri": 6.5, "confidence": "Medium", "role": "Compute & runtime", "hq": "San Francisco, US", "tie": null},
  {"rank": 66, "company": "Check Point", "aifi": 5.4, "mps": 6.0, "dri": 5.0, "confidence": "Medium", "role": "Runtime security", "hq": "Tel Aviv, IL", "tie": null},
  {"rank": 67, "company": "Databricks", "aifi": 5.4, "mps": 6.0, "dri": 5.0, "confidence": "Medium", "role": "Data & intelligence", "hq": "San Francisco, US", "tie": null},
  {"rank": 68, "company": "HiddenLayer", "aifi": 5.4, "mps": 6.0, "dri": 5.0, "confidence": "Medium", "role": "Runtime security", "hq": "Austin, US", "tie": null},
  {"rank": 69, "company": "Snowflake", "aifi": 5.4, "mps": 6.0, "dri": 5.0, "confidence": "Medium", "role": "Data & intelligence", "hq": "Distributed, US", "tie": null},
  {"rank": 70, "company": "Workday", "aifi": 5.4, "mps": 6.0, "dri": 5.0, "confidence": "Medium", "role": "Enterprise workflows", "hq": "Pleasanton, US", "tie": null},
  {"rank": 71, "company": "Cohere", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Medium", "role": "Models & reasoning", "hq": "Toronto, CA", "tie": null},
  {"rank": 72, "company": "CrowdStrike", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Medium", "role": "Runtime security", "hq": "Austin, US", "tie": null},
  {"rank": 73, "company": "Global Payments", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Low", "role": "Checkout & acquiring", "hq": "Atlanta, US", "tie": null},
  {"rank": 74, "company": "Mistral AI", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Medium", "role": "Models & reasoning", "hq": "Paris, FR", "tie": null},
  {"rank": 75, "company": "Oracle", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Medium", "role": "Enterprise workflows", "hq": "Austin, US", "tie": null},
  {"rank": 76, "company": "SAP", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Low", "role": "Enterprise workflows", "hq": "Walldorf, DE", "tie": null},
  {"rank": 77, "company": "Siemens", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Medium", "role": "Industry operations", "hq": "Munich, DE", "tie": null},
  {"rank": 78, "company": "Elliptic", "aifi": 5.0, "mps": 5.0, "dri": 5.0, "confidence": "Medium", "role": "Risk & compliance", "hq": "London, UK", "tie": null},
  {"rank": 79, "company": "Fetch.ai", "aifi": 4.9, "mps": 4.0, "dri": 5.5, "confidence": "Medium", "role": "Tools & orchestration", "hq": "Cambridge, UK", "tie": null},
  {"rank": 80, "company": "Hugging Face", "aifi": 4.9, "mps": 4.0, "dri": 5.5, "confidence": "Medium", "role": "Tools & orchestration", "hq": "New York, US", "tie": null},
  {"rank": 81, "company": "Klarna", "aifi": 4.7, "mps": 5.0, "dri": 4.5, "confidence": "Medium", "role": "Shopping & service", "hq": "London, UK", "tie": null},
  {"rank": 82, "company": "Morgan Stanley", "aifi": 4.7, "mps": 5.0, "dri": 4.5, "confidence": "Medium", "role": "Banking & treasury", "hq": "New York, US", "tie": null},
  {"rank": 83, "company": "LlamaIndex", "aifi": 4.6, "mps": 4.0, "dri": 5.0, "confidence": "Medium", "role": "Tools & orchestration", "hq": "San Francisco, US", "tie": null},
  {"rank": 84, "company": "Chainalysis", "aifi": 4.6, "mps": 4.0, "dri": 5.0, "confidence": "Low", "role": "Risk & compliance", "hq": "New York, US", "tie": null},
  {"rank": 85, "company": "CoreWeave", "aifi": 4.6, "mps": 4.0, "dri": 5.0, "confidence": "Low", "role": "Compute & runtime", "hq": "Livingston, US", "tie": null},
  {"rank": 86, "company": "Walmart", "aifi": 4.35, "mps": 3.0, "dri": 5.25, "confidence": "Medium", "role": "Shopping & service", "hq": "Bentonville, US", "tie": null},
  {"rank": 87, "company": "Ant Group", "aifi": 4.25, "mps": 5.0, "dri": 3.75, "confidence": "Low", "role": "Shopping & service", "hq": "Hangzhou, CN", "tie": null},
  {"rank": 88, "company": "Cognition", "aifi": 4.25, "mps": 5.0, "dri": 3.75, "confidence": "Low", "role": "Tools & orchestration", "hq": "San Francisco, US", "tie": null},
  {"rank": 89, "company": "Zenity", "aifi": 4.25, "mps": 5.0, "dri": 3.75, "confidence": "Low", "role": "Runtime security", "hq": "Tel Aviv, IL", "tie": null},
  {"rank": 90, "company": "BlackRock", "aifi": 3.85, "mps": 4.0, "dri": 3.75, "confidence": "Medium", "role": "Banking & treasury", "hq": "New York, US", "tie": null},
  {"rank": 91, "company": "Nasdaq", "aifi": 3.85, "mps": 4.0, "dri": 3.75, "confidence": "Low", "role": "Risk & compliance", "hq": "New York, US", "tie": null},
  {"rank": 92, "company": "Revolut", "aifi": 3.85, "mps": 4.0, "dri": 3.75, "confidence": "Medium", "role": "Banking & treasury", "hq": "London, UK", "tie": null},
  {"rank": 93, "company": "Epic Systems", "aifi": 3.8, "mps": 5.0, "dri": 3.0, "confidence": "Low", "role": "Industry operations", "hq": "Verona, US", "tie": null},
  {"rank": 94, "company": "Meta", "aifi": 3.6, "mps": 3.0, "dri": 4.0, "confidence": "Low", "role": "Models & reasoning", "hq": "Menlo Park, US", "tie": null},
  {"rank": 95, "company": "Bloomberg", "aifi": 3.45, "mps": 3.0, "dri": 3.75, "confidence": "Medium", "role": "Data & intelligence", "hq": "New York, US", "tie": null},
  {"rank": 96, "company": "Goldman Sachs", "aifi": 3.4, "mps": 4.0, "dri": 3.0, "confidence": "Low", "role": "Banking & treasury", "hq": "New York, US", "tie": null},
  {"rank": 97, "company": "Numerai", "aifi": 3.4, "mps": 4.0, "dri": 3.0, "confidence": "Low", "role": "Trading & allocation", "hq": "San Francisco, US", "tie": null},
  {"rank": 98, "company": "Alibaba", "aifi": 3.3, "mps": 3.0, "dri": 3.5, "confidence": "Medium", "role": "Models & reasoning", "hq": "Hangzhou, CN", "tie": null},
  {"rank": 99, "company": "DeepSeek", "aifi": 3.3, "mps": 3.0, "dri": 3.5, "confidence": "Medium", "role": "Models & reasoning", "hq": "Hangzhou, CN", "tie": null},
  {"rank": 100, "company": "Gensyn", "aifi": 1.7, "mps": 2.0, "dri": 1.5, "confidence": "Low", "role": "Compute & runtime", "hq": "London, UK", "tie": null},
];
