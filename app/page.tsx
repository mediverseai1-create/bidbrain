import Link from "next/link";
import { Header, Footer } from "./components";
import { plans } from "@/lib/plans";

const stats = [["24/7", "Campaign monitoring"], ["4", "AI-assisted tools"], ["1 click", "To act on a finding"], ["0", "Invented numbers"]];
const features = [
  { tag: "WASTE FINDER", title: "Catch the leaks.\nKeep the budget.", body: "BidBrain checks every campaign for spend that returns nothing and ranks each leak by how many dollars you could win back. You see the cause, the size and the fix on one screen.", href: "/tools/waste-finder", rows: [["Spring promo – broad", "No conversions", "$412"], ["Retargeting – 30d", "ROAS 0.7x", "$188"], ["Lookalike – US", "ROAS 0.9x", "$64"]] },
  { tag: "CREATIVE STUDIO", title: "Find the ad.\nMake it yours.", body: "Look at what competitors run, pick the angle that works, and let AI rebuild it around your product and voice. Save the best ideas to boards for your next test.", href: "/tools/creative-studio", rows: [["Hook: problem first", "Variation A", "Ready"], ["Hook: social proof", "Variation B", "Ready"], ["Hook: offer led", "Variation C", "Draft"]] },
  { tag: "BUDGET GUARD", title: "Rules that work\nwhile you sleep.", body: "Pause the losers and lift the winners with conditions you set once. Daily caps stop runaway spend, and every change lands in a log you can audit.", href: "/tools/budget-guard", rows: [["If CPA > $40 for 3 days", "Pause ad set", "On"], ["If ROAS > 3x", "Raise budget 15%", "On"], ["If frequency > 4", "Notify me", "On"]] },
  { tag: "REPORTS", title: "Answers, not\nspreadsheets.", body: "Turn raw results into a short, readable summary of what changed and what to do about it. Export any table when someone asks for the numbers.", href: "/tools/reports", rows: [["Spend this week", "", "$3,240"], ["Revenue", "", "$9,870"], ["Blended ROAS", "", "3.05x"]] },
];
const steps = [["Add your data", "Enter campaigns or import a CSV from your Meta export."], ["Get the scan", "BidBrain calculates ROAS, CPA and CTR, then flags every leak."], ["Read the why", "AI explains the findings in plain language, using only your figures."], ["Act and test", "Apply a rule, trim a budget, or generate new creative."]];
const uses = [["Ecommerce", "Shift spend toward the products that sell.", "/solutions/ecommerce"], ["Agencies", "Run many accounts with consistent rules.", "/solutions/agencies"], ["Lead generation", "Cut the cost of every lead.", "/solutions/lead-generation"]];
const faqs = [["Do I need a credit card to start?", "No. The Free plan only needs an email and password."], ["Does the AI make up numbers?", "No. Spend, ROAS, CPA and waste are calculated in code from your data. The AI only explains those results."], ["Can I upgrade later?", "Yes, from the Billing page. Access switches on once payment is confirmed."], ["Is my data private?", "Each account can only read its own records, enforced in the database."]];

function Mock({ rows }: { rows: string[][] }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-md">
      <div className="flex gap-1.5 mb-4"><i className="w-2.5 h-2.5 rounded-full bg-red-300" /><i className="w-2.5 h-2.5 rounded-full bg-amber-300" /><i className="w-2.5 h-2.5 rounded-full bg-green-300" /></div>
      {rows.map((r, i) => <div key={i} className="flex justify-between items-center border-t py-3 text-sm"><span className="font-medium">{r[0]}</span><span className="text-slate-500">{r[1]}</span><span className="font-semibold text-indigo-600">{r[2]}</span></div>)}
    </div>
  );
}

export default function Home() {
  return (<>
    <Header />
    <section className="mx-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 text-white min-h-[600px] flex items-end p-10 md:p-16 relative overflow-hidden">
      <p className="absolute top-8 left-10 font-mono text-[11px] tracking-widest">THE ART OF YOUR NEXT MOVE</p>
      <p className="absolute top-8 right-10 font-mono text-[11px] tracking-widest hidden md:block">BIDBRAIN / A NEW PERSPECTIVE</p>
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest mb-4">AGENTIC AI FOR YOUR META ADS</p>
        <h1 className="text-6xl md:text-7xl font-bold leading-[0.95] tracking-tight">The AI Buyer.<br />Built for Meta ads.</h1>
        <p className="mt-6 text-lg text-slate-200">Find wasted spend, create fresh ads and see what is working. BidBrain is your AI media buyer, with optimization, creative and reporting in one place.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/signup" className="rounded-full bg-white text-black px-8 py-4 font-semibold">Sign up free</Link>
          <Link href="/login" className="rounded-full border border-white/50 px-8 py-4 font-semibold">Sign in</Link>
        </div>
      </div>
    </section>

    <section className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center py-16 px-6">
      {stats.map(([n, l]) => <div key={l}><div className="text-4xl font-bold">{n}</div><div className="text-sm text-slate-500 mt-1">{l}</div></div>)}
    </section>

    <div id="tools" />
    {features.map((f, i) => (
      <section key={f.tag} className={`mx-6 mt-6 rounded-3xl p-10 md:p-16 grid md:grid-cols-2 gap-10 items-center ${i % 2 ? "bg-slate-100" : "bg-gradient-to-br from-stone-100 to-blue-200"}`}>
        <div className={i % 2 ? "md:order-2" : ""}>
          <p className="font-mono text-xs tracking-widest text-blue-800">{f.tag}</p>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mt-4 leading-[1.02] whitespace-pre-line">{f.title}</h2>
          <p className="mt-5 text-slate-600 max-w-md">{f.body}</p>
          <Link href={f.href} className="inline-block mt-8 font-semibold border-b-2 border-slate-900">Explore {f.tag.toLowerCase()} →</Link>
        </div>
        <div className="flex justify-center"><Mock rows={f.rows} /></div>
      </section>
    ))}

    <section className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-mono text-xs tracking-widest text-blue-800">HOW IT WORKS</p>
      <h2 className="text-5xl font-bold mt-3">From export to action in minutes.</h2>
      <div className="grid md:grid-cols-4 gap-6 mt-12">
        {steps.map(([t, d], i) => <div key={t} className="border rounded-2xl p-6"><div className="text-3xl font-bold text-indigo-600">0{i + 1}</div><h3 className="font-semibold mt-3">{t}</h3><p className="text-sm text-slate-600 mt-2">{d}</p></div>)}
      </div>
    </section>

    <section className="mx-6 rounded-3xl bg-slate-950 text-white p-10 md:p-16">
      <p className="font-mono text-xs tracking-widest text-indigo-300">BUILT FOR</p>
      <h2 className="text-5xl font-bold mt-3">Whoever owns the ad budget.</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {uses.map(([t, d, h]) => <Link key={t} href={h} className="rounded-2xl bg-slate-900 p-6 hover:bg-slate-800"><h3 className="font-semibold text-xl">{t}</h3><p className="text-slate-400 mt-2 text-sm">{d}</p><span className="inline-block mt-4 text-sm">Learn more →</span></Link>)}
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-5xl font-bold text-center">Simple pricing</h2>
      <div className="grid md:grid-cols-4 gap-6 mt-12">
        {plans.map(p => <div key={p.name} className="border rounded-2xl p-6"><h3 className="font-semibold">{p.name}</h3><div className="text-4xl font-bold my-3">${p.price}<span className="text-sm font-normal">/mo</span></div><ul className="text-sm text-slate-600 space-y-1">{p.features.slice(0, 3).map(x => <li key={x}>✓ {x}</li>)}</ul></div>)}
      </div>
      <div className="text-center mt-8"><Link href="/pricing" className="font-semibold border-b-2 border-black">Compare plans →</Link></div>
    </section>

    <section className="max-w-3xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-8">Questions</h2>
      {faqs.map(([q, a]) => <details key={q} className="border-t py-4"><summary className="font-semibold cursor-pointer">{q}</summary><p className="mt-2 text-slate-600">{a}</p></details>)}
    </section>

    <section className="mx-6 mt-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white text-center p-16">
      <h2 className="text-5xl font-bold">Put your ad budget to work.</h2>
      <p className="mt-4 text-indigo-100">Create a free account and see your first waste report today.</p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/signup" className="rounded-full bg-white text-black px-8 py-4 font-semibold">Sign up free</Link>
        <Link href="/login" className="rounded-full border border-white/60 px-8 py-4 font-semibold">Sign in</Link>
      </div>
    </section>
    <Footer />
  </>);
}
