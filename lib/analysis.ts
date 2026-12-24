export type Campaign = { id?: string; name: string; spend: number; impressions: number; clicks: number; conversions: number; revenue: number };
const r = (n: number) => Math.round(n * 100) / 100;
export const money = (n: number) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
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
  const campaigns = cs.map(c => ({ name: c.name, spend: Number(c.spend), revenue: Number(c.revenue), conversions: Number(c.conversions), ...metrics(c) }));
  const leaks = campaigns.map(c => {
    const loss = r(c.spend - c.revenue);
    const reason = loss <= 0 ? "" : c.conversions === 0 ? "Spend with no conversions" : "Return below spend";
    return { name: c.name, reason, wasted: reason ? loss : 0 };
  }).filter(l => l.reason).sort((a, b) => b.wasted - a.wasted);
  return {
    totals: { spend: r(spend), revenue: r(revenue), roas: spend ? r(revenue / spend) : 0, campaigns: cs.length },
    campaigns, leaks, wastedTotal: r(leaks.reduce((a, l) => a + l.wasted, 0)),
  };
}
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [[""]]; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], row = rows[rows.length - 1];
    if (quoted) {
      if (ch !== '"') row[row.length - 1] += ch;
      else if (text[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else quoted = false;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") row.push("");
    else if (ch === "\n") rows.push([""]);
    else if (ch !== "\r") row[row.length - 1] += ch;
  }
  return rows.filter(x => x.some(v => v.trim()));
}
