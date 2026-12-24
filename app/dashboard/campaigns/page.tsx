"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { metrics, type Campaign } from "@/lib/analysis";
const keys = ["name", "spend", "impressions", "clicks", "conversions", "revenue"] as const;
export default function Campaigns() {
  const [cs, setCs] = useState<Campaign[]>([]); const [msg, setMsg] = useState("");
  const load = () => supabase.from("campaigns").select("*").order("created_at", { ascending: false }).then(({ data }) => setCs(data ?? []));
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const row = Object.fromEntries(keys.map(k => [k, k === "name" ? String(f.get(k)) : Number(f.get(k) || 0)]));
    const { error } = await supabase.from("campaigns").insert(row as unknown as Campaign);
    setMsg(error ? error.message : "Added."); if (!error) { e.currentTarget.reset(); load(); }
  }
  async function csv(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const [head, ...lines] = (await file.text()).trim().split(/\r?\n/);
    const cols = head.split(",").map(s => s.trim().toLowerCase());
    if (!keys.every(k => cols.includes(k))) return setMsg(`CSV needs columns: ${keys.join(", ")}`);
    const rows = lines.map(l => { const v = l.split(","); const o: Record<string, string | number> = {};
      cols.forEach((c, i) => { if ((keys as readonly string[]).includes(c)) o[c] = c === "name" ? v[i].trim() : Number(v[i]) || 0; }); return o; });
    const { error } = await supabase.from("campaigns").insert(rows as unknown as Campaign[]);
    setMsg(error ? error.message : `Imported ${rows.length} rows.`); load();
  }
  async function del(id: string) { await supabase.from("campaigns").delete().eq("id", id); load(); }
  return (<div>
    <h1 className="text-3xl font-bold mb-6">Campaigns</h1>
    <form onSubmit={add} className="grid grid-cols-7 gap-2 bg-white p-4 rounded-2xl shadow">
      {keys.map(k => <input key={k} name={k} placeholder={k} required={k === "name"} type={k === "name" ? "text" : "number"} min={0} step="any" className="border rounded-lg p-2" />)}
      <button className="col-span-7 rounded-full bg-black text-white py-2 font-semibold">Add campaign</button>
    </form>
    <div className="my-4 text-sm">Or import CSV (columns: {keys.join(", ")}): <input type="file" accept=".csv" onChange={csv} /></div>
    {msg && <p className="text-sm mb-2">{msg}</p>}
    <table className="w-full bg-white rounded-2xl shadow text-sm"><thead><tr className="text-left"><th className="p-3">Name</th><th>Spend</th><th>Conv.</th><th>ROAS</th><th>CTR %</th><th>CPA</th><th /></tr></thead>
      <tbody>{cs.map(c => { const m = metrics(c); return <tr key={c.id} className="border-t"><td className="p-3">{c.name}</td><td>${c.spend}</td><td>{c.conversions}</td><td>{m.roas}x</td><td>{m.ctr}</td><td>{m.cpa ?? "—"}</td><td><button onClick={() => del(c.id!)} className="underline">Delete</button></td></tr>; })}</tbody></table>
  </div>);
}
