import type { OddsSource } from '@/data/sportsfi';

export type Odds = {
  /** Highest first; chance is 0 to 1. */
  outcomes: { name: string; chance: number }[];
  /** The leader's chance over time, where the platform publishes it. */
  history?: { time: number; chance: number }[];
};

type FeedSource = Extract<OddsSource, { kind: 'hyperliquid' | 'rain' | 'myriad' }>;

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
    const candles = ranked[0]
      ? await json<{ t: number; c: string }[]>(HYPERLIQUID, {
          type: 'candleSnapshot',
          req: { coin: `#${ranked[0].id}0`, interval: '1d', startTime: now - 90 * 86_400_000, endTime: now },
        }).catch(() => [])
      : [];
    odds = { outcomes: ranked, history: candles.map((c) => ({ time: c.t, chance: Number(c.c) })) };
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
  } else {
    type Outcome = { title: string; price: number; price_charts: { timeframe: string; prices: { value: number; timestamp: number }[] }[] };
    const market = await json<{ state: string; outcomes: Outcome[] }>(`https://api-v2.myriadprotocol.com/markets/${source.slug}`);
    if (market.state !== 'open') throw new Error('Closed');
    const ranked = [...market.outcomes].sort((a, b) => b.price - a.price);
    odds = {
      outcomes: ranked.map((o) => ({ name: o.title, chance: o.price })),
      history: ranked[0]?.price_charts.find((c) => c.timeframe === '30d')?.prices.map((p) => ({ time: p.timestamp * 1000, chance: p.value })),
    };
  }
  if (!odds.outcomes.length) throw new Error('No live price');
  return odds;
}
