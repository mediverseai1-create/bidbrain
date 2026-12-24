"use client";
import { useState } from "react";
import { api } from "@/lib/useAuth";
import Link from "next/link";
export default function Insights() {
  const [out, setOut] = useState<{ text?: string; analysis?: { wastedTotal: number } } | null>(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true); setErr(""); const r = await api("/api/ai/insights"); setBusy(false);
    if (!r.ok) { setErr(r.data.error); if (!r.data.analysis) return; }
    setOut(r.data);
  }
  return (<div className="max-w-2xl">
    <h1 className="text-3xl font-bold mb-2">AI Insights</h1>
    <p className="text-slate-600 mb-4">Figures are calculated from your data; AI only explains them. Uses 1 credit.</p>
    <button onClick={run} disabled={busy} className="rounded-full bg-black text-white px-6 py-3 font-semibold disabled:opacity-50">{busy ? "Analyzing…" : "Analyze my campaigns"}</button>
    {err && <p className="text-red-600 mt-4">{err} <Link href="/dashboard/billing" className="underline">Billing</Link></p>}
    {out?.text && <div className="mt-6 bg-white p-6 rounded-2xl shadow whitespace-pre-wrap">{out.text}</div>}
  </div>);
}
