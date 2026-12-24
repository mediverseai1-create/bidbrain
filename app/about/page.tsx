import { Header, Footer, Cta } from "../components";
export default function About() {
  return (<><Header /><main className="max-w-3xl mx-auto px-6 py-16">
    <p className="eyebrow">About BidBrain</p>
    <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">The decision layer for advertising budgets.</h1>
    <p className="mt-6 text-slate-600">Advertising teams lose money in the gap between a report and a decision. BidBrain closes it: the AI analyzes performance, forecasts the cost of inaction, decides the next move and drafts the creative to test.</p>
    <p className="mt-4 text-slate-600">Every financial figure is calculated directly from your data. The AI interprets those figures and recommends action, and your team stays in command of the ad account.</p>
    <div className="mt-8"><Cta /></div>
  </main><Footer /></>);
}
