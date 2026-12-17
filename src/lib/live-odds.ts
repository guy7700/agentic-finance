import type { OddsSource } from '@/data/sportsfi';

export type Odds = {
  /** Highest first; chance is 0 to 1. */
  outcomes: { name: string; chance: number; /** Chance over time, where the platform publishes it. */ history?: Point[] }[];
};

export type Point = { time: number; chance: number };

type FeedSource = Extract<OddsSource, { kind: 'hyperliquid' | 'rain' | 'myriad' | 'manifold' }>;

async function json<T>(url: string, body?: object): Promise<T> {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15_000),
    ...(body && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }),
  });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res.json() as Promise<T>;
}

const HYPERLIQUID = 'https://api.hyperliquid.xyz/info';
let mids: { at: number; data: Promise<Record<string, string>> } | undefined;

/** One price list serves every Hyperliquid card, so they share the request. */
function hyperliquidMids() {
  if (!mids || Date.now() - mids.at > 30_000) mids = { at: Date.now(), data: json(HYPERLIQUID, { type: 'allMids' }) };
  return mids.data;
}

/** Only the leaders are drawn, so only theirs is read. */
const CHARTED = 3;

const byChance = (a: { chance: number }, b: { chance: number }) => b.chance - a.chance;

/** Read in the visitor's browser from each platform's public feed. Throws if there is no live price. */
export async function loadOdds(source: FeedSource): Promise<Odds> {
  let odds: Odds;
  if (source.kind === 'hyperliquid') {
    const prices = await hyperliquidMids();
    // "#" + outcome + side, where side 0 is Yes.
    const ranked = source.outcomes
      .map(([id, name]) => ({ id, name, chance: Number(prices[`#${id}0`]) }))
      .filter((o) => o.chance > 0)
      .sort(byChance);
    const now = Date.now();
    const outcomes = await Promise.all(
      ranked.map(async ({ id, name, chance }, i) => {
        if (i >= CHARTED) return { name, chance };
        const candles = await json<{ t: number; c: string }[]>(HYPERLIQUID, {
          type: 'candleSnapshot',
          req: { coin: `#${id}0`, interval: '1d', startTime: now - 90 * 86_400_000, endTime: now },
        }).catch(() => []);
        return { name, chance, history: [...candles.map((c) => ({ time: c.t, chance: Number(c.c) })), { time: now, chance }] };
      }),
    );
    odds = { outcomes };
  } else if (source.kind === 'rain') {
    type Pool = { status: string; subPools: { question: string; options: { optionName: string; price: number }[] }[] };
    const { data } = await json<{ data: { poolData: Pool } }>(`https://prod-api.rain.trade/markets/${source.id}`);
    const { status, subPools } = data.poolData;
    if (status !== 'Live') throw new Error('Closed');
    odds = {
      outcomes:
        subPools.length === 1
          ? subPools[0].options.map((o) => ({ name: o.optionName, chance: o.price }))
          : subPools.map((s) => ({ name: s.question.trim(), chance: s.options[0].price })).sort(byChance),
    };
  } else if (source.kind === 'manifold') {
    type Market = { id: string; isResolved: boolean; answers: { id: string; text: string; probability: number }[] };
    const market = await json<Market>(`https://api.manifold.markets/v0/slug/${source.slug}`);
    if (market.isResolved) throw new Error('Closed');
    const ranked = [...market.answers].sort((a, b) => b.probability - a.probability);
    // Newest first, 1,000 at most.
    const trades = await json<{ answerId: string; createdTime: number; probAfter: number }[]>(
      `https://api.manifold.markets/v0/bets?contractId=${market.id}&limit=1000`,
    ).catch(() => []);
    const now = Date.now();
    odds = {
      outcomes: ranked.map((a) => {
        const own = trades.filter((t) => t.answerId === a.id).reverse();
        return {
          name: source.names?.[a.text] ?? a.text,
          chance: a.probability,
          // Other answers' trades move this one too, so the line ends on today's figure.
          history: own.length > 2 ? [...own.map((t) => ({ time: t.createdTime, chance: t.probAfter })), { time: now, chance: a.probability }] : undefined,
        };
      }),
    };
  } else {
    type Outcome = { title: string; price: number; price_charts: { timeframe: string; prices: { value: number; timestamp: number }[] }[] };
    const market = await json<{ state: string; outcomes: Outcome[] }>(`https://api-v2.myriadprotocol.com/markets/${source.slug}`);
    if (market.state !== 'open') throw new Error('Closed');
    const ranked = [...market.outcomes].sort((a, b) => b.price - a.price);
    odds = {
      outcomes: ranked.map((o) => ({
        name: o.title,
        chance: o.price,
        history: o.price_charts.find((c) => c.timeframe === '30d')?.prices.map((p) => ({ time: p.timestamp * 1000, chance: p.value })),
      })),
    };
  }
  if (!odds.outcomes.length) throw new Error('No live price');
  return odds;
}
