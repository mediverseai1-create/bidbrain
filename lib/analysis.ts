export type Campaign = { id?: string; name: string; spend: number; impressions: number; clicks: number; conversions: number; revenue: number };
const r = (n: number) => Math.round(n * 100) / 100;
export function metrics(c: Campaign) {
  return {
    ctr: c.impressions ? r((c.clicks / c.impressions) * 100) : 0,
    cpa: c.conversions ? r(c.spend / c.conversions) : null,
    roas: c.spend ? r(c.revenue / c.spend) : 0,
  };
}
export function analyze(cs: Campaign[]) {
  const spend = cs.reduce((a, c) => a + Number(c.spend), 0);
  const revenue = cs.reduce((a, c) => a + Number(c.revenue), 0);
  const leaks = cs.map(c => {
    const m = metrics(c);
    let reason = "";
    let wasted = 0;
    if (c.spend > 0 && c.conversions === 0) { reason = "Spend with zero conversions"; wasted = Number(c.spend); }
    else if (m.roas > 0 && m.roas < 1) { reason = "ROAS below 1 (losing money)"; wasted = r(Number(c.spend) - Number(c.revenue)); }
    return { name: c.name, reason, wasted, ...m };
  }).filter(l => l.reason).sort((a, b) => b.wasted - a.wasted);
  return {
    totals: { spend: r(spend), revenue: r(revenue), roas: spend ? r(revenue / spend) : 0, campaigns: cs.length },
    leaks, wastedTotal: r(leaks.reduce((a, l) => a + l.wasted, 0)),
  };
}
