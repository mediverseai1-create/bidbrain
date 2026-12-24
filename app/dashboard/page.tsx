"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { analyze, type Campaign } from "@/lib/analysis";
export default function Overview() {
  const [cs, setCs] = useState<Campaign[] | null>(null);
  useEffect(() => { supabase.from("campaigns").select("*").then(({ data }) => setCs(data ?? [])); }, []);
  if (!cs) return <p>Loading…</p>;
  if (!cs.length) return <div><h1 className="text-3xl font-bold">Welcome</h1><p className="mt-2">No campaign data yet. <Link className="underline" href="/dashboard/campaigns">Add your campaigns</Link> to get a waste report.</p></div>;
  const a = analyze(cs);
  const stat = (l: string, v: string) => <div className="bg-white rounded-2xl p-5 shadow"><div className="text-sm text-slate-500">{l}</div><div className="text-3xl font-bold">{v}</div></div>;
  return (<div>
    <h1 className="text-3xl font-bold mb-6">Overview</h1>
    <div className="grid grid-cols-4 gap-4">{stat("Spend", `$${a.totals.spend}`)}{stat("Revenue", `$${a.totals.revenue}`)}{stat("ROAS", `${a.totals.roas}x`)}{stat("Estimated waste", `$${a.wastedTotal}`)}</div>
    <h2 className="text-xl font-semibold mt-10 mb-3">Biggest leaks</h2>
    <table className="w-full bg-white rounded-2xl shadow text-sm"><thead><tr className="text-left"><th className="p-3">Campaign</th><th>Reason</th><th>Wasted</th></tr></thead>
      <tbody>{a.leaks.map(l => <tr key={l.name} className="border-t"><td className="p-3">{l.name}</td><td>{l.reason}</td><td>${l.wasted}</td></tr>)}
        {!a.leaks.length && <tr><td className="p-3" colSpan={3}>No leaks detected.</td></tr>}</tbody></table>
  </div>);
}
