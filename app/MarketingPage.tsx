import { Header, Footer, Cta } from "./components";
import type { Page } from "@/lib/content";
export default function MarketingPage({ p }: { p: Page }) {
  return (<><Header />
    <section className="mx-3 sm:mx-6 rounded-3xl bg-gradient-to-br from-stone-100 to-indigo-200 p-6 sm:p-16">
      <p className="eyebrow">BidBrain AI</p>
      <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight">{p.title}</h1>
      <p className="mt-4 text-xl sm:text-2xl text-slate-700">{p.tagline}</p>
      <p className="mt-4 max-w-2xl text-slate-600">{p.intro}</p>
      <div className="mt-8"><Cta /></div>
    </section>
    <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5 mt-12 px-4">
      {p.points.map(([t, d]) => <div key={t} className="card"><h2 className="font-semibold">{t}</h2><p className="text-sm text-slate-600 mt-2">{d}</p></div>)}
    </section>
    <Footer /></>);
}
