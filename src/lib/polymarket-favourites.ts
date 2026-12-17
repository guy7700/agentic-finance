import type { OddsPrediction } from '@/data/sportsfi';

type Market = { slug: string; active?: boolean; closed?: boolean; outcomePrices?: string };

/**
 * A Polymarket embed shows one team, so at each build this picks the current favourite. Only the
 * market's name is used; its odds come from the official embed. Falls back to the one in the data.
 */
export async function withPolymarketFavourites(items: OddsPrediction[]): Promise<OddsPrediction[]> {
  return Promise.all(
    items.map(async (item) => {
      if (item.source.kind !== 'polymarket') return item;
      try {
        const res = await fetch(`https://gamma-api.polymarket.com/events?slug=${item.source.event}`, { signal: AbortSignal.timeout(10_000) });
        const [event] = (await res.json()) as { markets: Market[] }[];
        const yes = (m: Market) => Number(JSON.parse(m.outcomePrices ?? '["0"]')[0]);
        const best = event.markets.filter((m) => m.active && !m.closed).sort((a, b) => yes(b) - yes(a))[0];
        return best ? { ...item, source: { ...item.source, market: best.slug } } : item;
      } catch {
        return item;
      }
    }),
  );
}
