import Link from "next/link";
import { plans } from "@/lib/plans";
export default function PlanCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
      {plans.map(p => <div key={p.id} className="card flex flex-col">
        <h3 className="font-semibold">{p.name}</h3>
        <div className="text-4xl font-bold my-4">${p.price}<span className="text-sm font-normal text-slate-500"> / month</span></div>
        <ul className="text-sm text-slate-600 space-y-2 flex-1 list-disc pl-4 marker:text-indigo-600">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
        <Link href={p.price ? `/checkout?plan=${p.id}` : "/signup"} className="btn mt-6">Sign up</Link>
      </div>)}
    </div>
  );
}
