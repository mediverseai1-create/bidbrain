"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/useAuth";
import { plans, creditLimits } from "@/lib/plans";
export default function Billing() {
  const user = useAuth(); const [plan, setPlan] = useState("free"); const [used, setUsed] = useState(0);
  useEffect(() => {
    supabase.from("profiles").select("plan").maybeSingle().then(({ data }) => setPlan(data?.plan ?? "free"));
    const s = new Date(); s.setUTCDate(1); s.setUTCHours(0, 0, 0, 0);
    supabase.from("ai_generations").select("id", { count: "exact", head: true }).gte("created_at", s.toISOString()).then(({ count }) => setUsed(count ?? 0));
  }, []);
  return (<div>
    <h1 className="text-3xl font-bold mb-2">Billing</h1>
    <p className="mb-6">Current plan: <b className="capitalize">{plan}</b> · AI credits this month: {used} / {creditLimits[plan]}</p>
    <div className="grid grid-cols-3 gap-4 max-w-4xl">{plans.filter(p => p.price > 0).map(p =>
      <div key={p.name} className="bg-white p-5 rounded-2xl shadow"><h2 className="font-semibold">{p.name}</h2><div className="text-3xl font-bold my-2">${p.price}</div>
        <a href={`${p.link}?client_reference_id=${user?.id}`} className="block rounded-full bg-black text-white text-center py-2 font-semibold">{p.cta}</a></div>)}</div>
    <p className="text-xs text-slate-500 mt-4">Paid access is activated only after Stripe confirms payment to our webhook; this can take a minute.</p>
  </div>);
}
