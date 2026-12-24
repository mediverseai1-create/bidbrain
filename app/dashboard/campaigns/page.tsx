"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { metrics, money, parseCsv, type Campaign } from "@/lib/analysis";
const keys = ["name", "spend", "impressions", "clicks", "conversions", "revenue"] as const;
const labels = ["Campaign name", "Spend", "Impressions", "Clicks", "Conversions", "Revenue"];
const failure = "The change could not be saved. Check that all values are positive numbers and that counts are whole numbers.";
export default function Campaigns() {
  const [cs, setCs] = useState<Campaign[]>([]); const [msg, setMsg] = useState("");
  const load = () => supabase.from("campaigns").select("*").order("created_at", { ascending: false }).then(({ data, error }) => error ? setMsg("Campaigns could not be loaded. Refresh the page.") : setCs(data ?? []));
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form);
    const row = Object.fromEntries(keys.map(k => [k, k === "name" ? String(f.get(k)) : Number(f.get(k) || 0)]));
    const { error } = await supabase.from("campaigns").insert(row as unknown as Campaign);
    setMsg(error ? failure : "Campaign added."); if (!error) { form.reset(); load(); }
  }
  async function csv(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target; const file = input.files?.[0]; if (!file) return;
    const [head, ...lines] = parseCsv((await file.text()).replace(/^\uFEFF/, ""));
    input.value = "";
    const cols = (head ?? []).map(s => s.trim().toLowerCase());
    if (!lines.length || !keys.every(k => cols.includes(k))) return setMsg(`The CSV needs data rows and these columns: ${keys.join(", ")}.`);
    const rows = lines.map(v => Object.fromEntries(keys.map(k => { const s = (v[cols.indexOf(k)] ?? "").trim(); return [k, k === "name" ? s : Number(s.replace(/[$,]/g, "")) || 0]; })));
    const { error } = await supabase.from("campaigns").insert(rows as unknown as Campaign[]);
    setMsg(error ? failure : `Imported ${rows.length} ${rows.length === 1 ? "campaign" : "campaigns"}.`); load();
  }
  async function del(id: string) { const { error } = await supabase.from("campaigns").delete().eq("id", id); if (error) setMsg(failure); load(); }
  return (<div>
    <h1 className="text-3xl font-bold mb-6">Campaigns</h1>
    <form onSubmit={add} className="card grid grid-cols-2 xl:grid-cols-6 gap-3">
      {keys.map((k, i) => <label key={k} className="text-xs text-slate-500">{labels[i]}<input name={k} required={k === "name"} type={k === "name" ? "text" : "number"} min={0} step={k === "spend" || k === "revenue" ? "0.01" : "1"} className="input mt-1" /></label>)}
      <button className="btn col-span-full">Add campaign</button>
    </form>
    <label className="block my-4 text-sm">Import CSV with columns {keys.join(", ")}:<input type="file" accept=".csv" onChange={csv} className="block mt-2 max-w-full" /></label>
    {msg && <p role="status" className="text-sm mb-3 text-indigo-700">{msg}</p>}
    <div className="card overflow-x-auto"><table className="w-full text-sm whitespace-nowrap"><thead><tr className="text-left">{["Campaign", "Spend", "Conversions", "Return", "Click rate", "Cost per acquisition", ""].map((h, i) => <th key={i} className="py-2 pr-4">{h}</th>)}</tr></thead>
      <tbody>{cs.map(c => { const m = metrics(c); return <tr key={c.id} className="border-t border-slate-200"><td className="py-3 pr-4">{c.name}</td><td className="pr-4">{money(c.spend)}</td><td className="pr-4">{c.conversions}</td><td className="pr-4">{m.roas}x</td><td className="pr-4">{m.ctr}%</td><td className="pr-4">{m.cpa === null ? "None" : money(m.cpa)}</td><td><button onClick={() => del(c.id!)} className="underline cursor-pointer">Delete</button></td></tr>; })}
        {!cs.length && <tr><td colSpan={7} className="py-3">No campaigns yet. Add one above or import a CSV.</td></tr>}</tbody></table></div>
  </div>);
}
