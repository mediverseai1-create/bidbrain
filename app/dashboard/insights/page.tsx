"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/useAuth";
import { supabase } from "@/lib/supabase";
type Result = { summary: string; decisions: { campaign: string; action: string; reason: string; forecast: string }[] };
export default function Decisions() {
  const [out, setOut] = useState<Result | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { supabase.from("ai_generations").select("output").eq("kind", "insights").order("created_at", { ascending: false }).limit(1).maybeSingle().then(({ data }) => { if (data?.output?.decisions) setOut(data.output); }); }, []);
  async function run() {
    setBusy(true); setErr(""); const r = await api("/api/ai/insights"); setBusy(false);
    if (r.ok) setOut(r.data); else setErr(r.data.error);
  }
  return (<div className="max-w-3xl">
    <h1 className="text-3xl font-bold mb-2">Decision Engine</h1>
    <p className="text-slate-600 mb-5">The AI analyzes your calculated performance, decides an action for each campaign and forecasts the effect. Each run uses one AI run from your plan.</p>
    <button onClick={run} disabled={busy} className="btn">{busy ? "Analyzing" : "Run analysis"}</button>
    {err && <p role="status" className="text-red-700 mt-4">{err} <Link href="/dashboard/billing" className="underline">View plan</Link></p>}
    {out && <div className="mt-6 space-y-4">
      <div className="card">{out.summary}</div>
      {out.decisions.map((d, i) => <div key={i} className="card"><div className="flex justify-between gap-3"><h2 className="font-semibold">{d.campaign}</h2><span className="eyebrow">{d.action}</span></div><p className="mt-2 text-sm text-slate-600">{d.reason}</p><p className="mt-2 text-sm"><b>Forecast:</b> {d.forecast}</p></div>)}
    </div>}
  </div>);
}
