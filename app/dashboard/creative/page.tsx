"use client";
import { useState } from "react";
import { api } from "@/lib/useAuth";
type V = { headline: string; primaryText: string; cta: string };
export default function Creative() {
  const [v, setV] = useState<V[]>([]); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const r = await api("/api/ai/creative", Object.fromEntries(new FormData(e.currentTarget))); setBusy(false);
    r.ok ? setV(r.data.variations) : setErr(r.data.error);
  }
  return (<div className="max-w-2xl">
    <h1 className="text-3xl font-bold mb-4">Creative Studio</h1>
    <form onSubmit={go} className="space-y-3">
      <input name="product" required placeholder="Your product" className="w-full border rounded-lg p-3" />
      <input name="audience" placeholder="Target audience" className="w-full border rounded-lg p-3" />
      <textarea name="inspiration" placeholder="Paste a competitor ad concept for inspiration (optional)" rows={3} className="w-full border rounded-lg p-3" />
      <button disabled={busy} className="rounded-full bg-black text-white px-6 py-3 font-semibold disabled:opacity-50">{busy ? "Generating…" : "Generate variations"}</button>
    </form>
    {err && <p className="text-red-600 mt-4">{err}</p>}
    <div className="mt-6 space-y-4">{v.map((x, i) => <div key={i} className="bg-white p-5 rounded-2xl shadow"><b>{x.headline}</b><p className="mt-2 text-sm">{x.primaryText}</p><span className="inline-block mt-3 text-xs border rounded-full px-3 py-1">{x.cta}</span></div>)}</div>
  </div>);
}
