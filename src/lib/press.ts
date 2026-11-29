import { pressMentions } from '@/data/media';

/** Best-known outlets first; any other outlet keeps its order after these. */
const OUTLET_ORDER = ['TradingView', 'Binance Square', 'CoinMarketCap', 'Business Insider', 'TheStreet', 'Benzinga', 'The Defiant'];
const rank = (outlet: string) => {
  const i = OUTLET_ORDER.indexOf(outlet);
  return i === -1 ? OUTLET_ORDER.length : i;
};

/** Past-event ids whose press entries use a gallery collection id instead. */
const ALIASES: Record<string, string> = { 'web2-to-web3-2025': 'web2toweb3-abu-dhabi-2025' };

/**
 * The sites that published our press releases and coverage about one past event, one link per
 * outlet (its newest article on that event), best-known outlets first. Chainwire, the
 * distributor, is never listed.
 */
export function pressForEvent(eventId: string): { outlet: string; url: string }[] {
  const edition = ALIASES[eventId] ?? eventId;
  const seen = new Set<string>();
  const out: { outlet: string; url: string }[] = [];
  for (const m of pressMentions.filter((p) => p.edition === edition)) {
    const articles = m.kind === 'release' ? (m.pickups ?? []) : [{ outlet: m.outlet, url: m.url }];
    for (const a of articles) {
      if (seen.has(a.outlet)) continue;
      seen.add(a.outlet);
      out.push({ outlet: a.outlet, url: a.url });
    }
  }
  return out.sort((a, b) => rank(a.outlet) - rank(b.outlet));
}
