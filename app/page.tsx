import Link from "next/link";
import { Header, Footer, Cta } from "./components";
import PlanCards from "./PlanCards";

const features = [
  { tag: "Waste Intelligence", title: "Find the losses before they compound.", body: "BidBrain analyzes every campaign, calculates the true return and ranks each loss by the money at stake, so operators attack the largest leak first.", href: "/tools/waste-intelligence", rows: [["Prospecting, broad", "No conversions", "$412"], ["Retargeting, 30 days", "ROAS 0.7x", "$188"], ["Lookalike, US", "ROAS 0.9x", "$64"]] },
  { tag: "Decision Engine", title: "Move from reporting to deciding.", body: "The AI decides whether to scale, hold, reduce or pause each campaign, forecasts the effect and states its reasoning for your team to act on.", href: "/tools/decision-engine", rows: [["Catalog sales", "ROAS 3.8x", "Scale"], ["Brand awareness", "ROAS 1.2x", "Hold"], ["Prospecting, broad", "No conversions", "Pause"]] },
  { tag: "Creative Studio", title: "Automate the creative pipeline.", body: "Brief it once. The AI generates three distinct ad variations with headlines, primary text and calls to action, ready for your next test cycle.", href: "/tools/creative-studio", rows: [["Problem-led hook", "Variation A", "Ready"], ["Proof-led hook", "Variation B", "Ready"], ["Offer-led hook", "Variation C", "Ready"]] },
];
const steps = [["Load performance", "Import your Meta export as CSV or enter campaigns directly."], ["Analyze", "BidBrain calculates return, acquisition cost and losses."], ["Decide", "The AI assigns an action and a forecast to each campaign."], ["Launch the next test", "Generate new creative and put recovered budget to work."]];
const uses = [["Ecommerce", "Protect margin on every campaign.", "/solutions/ecommerce"], ["Agencies", "Deliver senior judgment on every account.", "/solutions/agencies"], ["Lead generation", "Drive down the cost of every lead.", "/solutions/lead-generation"]];
const faqs = [["Which decisions does the AI make?", "It recommends whether each campaign should be scaled, held, reduced or paused, forecasts the effect and explains why."], ["Where do the numbers come from?", "Spend, return, acquisition cost and losses are calculated directly from the data you load. The AI interprets them."], ["Does BidBrain change our ad account?", "No. Your team reviews each decision and executes it in Meta Ads Manager."], ["Is company data isolated?", "Yes. Database security rules restrict each account to its own records."]];

export default function Home() {
  return (<>
    <Header />
    <section className="relative mx-3 sm:mx-6 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-700 to-slate-950 text-white min-h-[520px] flex items-end p-6 sm:p-16">
      <div className="max-w-3xl">
        <p className="font-mono text-xs tracking-widest uppercase mb-4">AI-native ad intelligence for business teams</p>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-none tracking-tight">The AI that decides where your ad budget goes.</h1>
        <p className="mt-6 text-lg text-slate-200 max-w-2xl">BidBrain analyzes Meta campaign performance, forecasts wasted spend, decides the next budget move and automates creative production, so your team cuts cost and compounds revenue.</p>
        <div className="mt-8"><Cta /></div>
      </div>
    </section>

    {features.map((f, i) => (
      <section key={f.tag} className={`mx-3 sm:mx-6 mt-6 rounded-3xl p-6 sm:p-16 grid lg:grid-cols-2 gap-10 items-center ${i % 2 ? "bg-slate-100" : "bg-gradient-to-br from-stone-100 to-indigo-200"}`}>
        <div className={i % 2 ? "lg:order-2" : ""}>
          <p className="eyebrow">{f.tag}</p>
          <h2 className="text-3xl sm:text-5xl font-bold mt-4 tracking-tight">{f.title}</h2>
          <p className="mt-5 text-slate-600 max-w-md">{f.body}</p>
          <Link href={f.href} className="inline-block mt-6 font-semibold underline underline-offset-4">Inside {f.tag}</Link>
        </div>
        <figure className="w-full max-w-md justify-self-center">
          <div className="rounded-2xl bg-white shadow-xl p-5">
            {f.rows.map(r => <div key={r[0]} className="grid grid-cols-[1fr_auto_auto] gap-3 border-t first:border-0 border-slate-200 py-3 text-sm"><span className="font-medium">{r[0]}</span><span className="text-slate-500">{r[1]}</span><span className="font-semibold text-indigo-600">{r[2]}</span></div>)}
          </div>
          <figcaption className="mt-2 text-xs text-slate-500 text-center">Illustrative data</figcaption>
        </figure>
      </section>
    ))}

    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
      <p className="eyebrow">How it works</p>
      <h2 className="text-3xl sm:text-5xl font-bold mt-3 tracking-tight">From raw export to decisive action.</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
        {steps.map(([t, d], i) => <div key={t} className="card"><div className="text-3xl font-bold text-indigo-600">0{i + 1}</div><h3 className="font-semibold mt-3">{t}</h3><p className="text-sm text-slate-600 mt-2">{d}</p></div>)}
      </div>
    </section>

    <section className="mx-3 sm:mx-6 rounded-3xl bg-slate-950 text-white p-6 sm:p-16">
      <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Built for the teams accountable for revenue.</h2>
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {uses.map(([t, d, h]) => <Link key={t} href={h} className="rounded-2xl bg-slate-900 p-6 hover:bg-slate-800"><h3 className="font-semibold text-xl">{t}</h3><p className="text-slate-400 mt-2 text-sm">{d}</p></Link>)}
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
      <h2 className="text-3xl sm:text-5xl font-bold text-center tracking-tight">Scale intelligence with your spend.</h2>
      <PlanCards />
    </section>

    <section className="max-w-3xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6">Questions operators ask</h2>
      {faqs.map(([q, a]) => <details key={q} className="border-t border-slate-200 py-4"><summary className="font-semibold cursor-pointer">{q}</summary><p className="mt-2 text-slate-600">{a}</p></details>)}
    </section>

    <section className="mx-3 sm:mx-6 mt-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-slate-950 text-white text-center p-8 sm:p-16 flex flex-col items-center">
      <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Put every ad dollar under intelligent command.</h2>
      <p className="mt-4 mb-8 text-indigo-100">Load your campaigns and get your first AI decisions today.</p>
      <Cta />
    </section>
    <Footer />
  </>);
}
