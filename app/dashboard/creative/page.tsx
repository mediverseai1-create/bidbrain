"use client";
import { useState } from "react";
import { api } from "@/lib/useAuth";
type V = { headline: string; primaryText: string; cta: string };
export default function Creative() {
  const [v, setV] = useState<V[]>([]); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const r = await api("/api/ai/creative", Object.fromEntries(new FormData(e.currentTarget))); setBusy(false);
    if (r.ok) setV(r.data.variations); else setErr(r.data.error);
  }
  return (<div className="max-w-2xl">
    <h1 className="text-3xl font-bold mb-2">Creative Studio</h1>
    <p className="text-slate-600 mb-5">Brief the AI and receive three ad variations to test.</p>
    <form onSubmit={go} className="space-y-3">
      <input name="product" required maxLength={500} aria-label="Product or offer" placeholder="Product or offer" className="input" />
      <input name="audience" maxLength={500} aria-label="Target audience" placeholder="Target audience" className="input" />
      <textarea name="inspiration" maxLength={2000} aria-label="Reference angle" placeholder="Reference angle (optional)" rows={3} className="input" />
      <button disabled={busy} className="btn">{busy ? "Generating" : "Generate variations"}</button>
    </form>
    {err && <p role="status" className="text-red-700 mt-4">{err}</p>}
    <div className="mt-6 space-y-4">{v.map((x, i) => <div key={i} className="card"><b>{x.headline}</b><p className="mt-2 text-sm">{x.primaryText}</p><p className="mt-3 text-xs text-slate-500">Call to action: {x.cta}</p></div>)}</div>
  </div>);
}
