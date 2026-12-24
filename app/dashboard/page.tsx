"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { analyze, money, type Campaign } from "@/lib/analysis";
export default function Overview() {
  const [cs, setCs] = useState<Campaign[] | null>(null); const [failed, setFailed] = useState(false);
  useEffect(() => { supabase.from("campaigns").select("*").then(({ data, error }) => error ? setFailed(true) : setCs(data ?? [])); }, []);
  if (failed) return <p>Your campaign data could not be loaded. Refresh the page to try again.</p>;
  if (!cs) return <p>Loading campaign data.</p>;
  if (!cs.length) return <div className="card max-w-xl"><h1 className="text-2xl font-bold">Load your first campaigns</h1><p className="mt-2 text-slate-600">BidBrain needs performance data to analyze. <Link className="underline" href="/dashboard/campaigns">Open Campaigns</Link> to import a CSV or enter results.</p></div>;
  const a = analyze(cs);
  return (<div>
    <h1 className="text-3xl font-bold mb-6">Overview</h1>
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{[["Spend", money(a.totals.spend)], ["Revenue", money(a.totals.revenue)], ["Return on ad spend", `${a.totals.roas}x`], ["Unrecovered spend", money(a.wastedTotal)]].map(([l, v]) => <div key={l} className="card"><div className="text-sm text-slate-500">{l}</div><div className="text-3xl font-bold break-words">{v}</div></div>)}</div>
    <h2 className="text-xl font-semibold mt-10 mb-3">Largest losses</h2>
    <div className="card overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left"><th className="py-2 pr-4">Campaign</th><th className="pr-4">Reason</th><th>Unrecovered</th></tr></thead>
      <tbody>{a.leaks.map((l, i) => <tr key={i} className="border-t border-slate-200"><td className="py-3 pr-4">{l.name}</td><td className="pr-4">{l.reason}</td><td>{money(l.wasted)}</td></tr>)}
        {!a.leaks.length && <tr><td className="py-3" colSpan={3}>Every campaign is returning at least what it spends.</td></tr>}</tbody></table></div>
    <p className="mt-6"><Link href="/dashboard/insights" className="underline font-semibold">Get AI decisions for these campaigns</Link></p>
  </div>);
}
