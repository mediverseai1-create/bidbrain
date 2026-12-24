import { Header, Footer } from "../components";
import { plans } from "@/lib/plans";
export default function Pricing() {
  return (<><Header />
    <main className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-center">Pricing</h1>
      <div className="grid md:grid-cols-4 gap-6 mt-12">
        {plans.map(p => <div key={p.name} className="border rounded-2xl p-6 flex flex-col">
          <h2 className="text-xl font-semibold">{p.name}</h2>
          <div className="text-4xl font-bold my-4">${p.price}<span className="text-base font-normal">/mo</span></div>
          <ul className="text-sm text-slate-600 space-y-2 flex-1">{p.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
          <a href={p.link} className="mt-6 rounded-full bg-black text-white text-center py-3 font-semibold">{p.cta}</a>
        </div>)}
      </div>
    </main><Footer /></>);
}
