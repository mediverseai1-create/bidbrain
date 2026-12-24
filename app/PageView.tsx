import Link from "next/link";
import { Header, Footer } from "./components";
import type { Page } from "@/lib/content";
export default function PageView({ p }: { p: Page }) {
  return (<><Header />
    <section className="mx-6 rounded-3xl bg-gradient-to-br from-stone-100 to-blue-200 p-16">
      <h1 className="text-6xl font-bold text-slate-900">{p.title}</h1>
      <p className="mt-4 text-2xl text-slate-700">{p.tagline}</p>
      <p className="mt-4 max-w-2xl text-slate-600">{p.intro}</p>
      <div className="mt-8 flex gap-4">
        <Link href="/signup" className="rounded-full bg-black text-white px-8 py-3 font-semibold">Sign up free</Link>
        <Link href="/login" className="rounded-full border border-black px-8 py-3 font-semibold">Sign in</Link>
      </div>
    </section>
    <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-12 px-6">
      {p.points.map(([t, d]) => <div key={t} className="border rounded-2xl p-6"><h3 className="font-semibold">{t}</h3><p className="text-sm text-slate-600 mt-2">{d}</p></div>)}
    </section>
    <Footer /></>);
}
