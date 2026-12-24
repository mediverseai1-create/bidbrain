import { Header, Footer } from "../components";
export default function About() {
  return (<><Header /><main className="max-w-3xl mx-auto px-6 py-16">
    <h1 className="text-5xl font-bold">About BidBrain</h1>
    <p className="mt-6 text-slate-600">BidBrain exists because most ad budgets leak quietly. We built an AI media buyer that watches Meta campaigns continuously, explains what it finds in plain language, and lets you act in a click.</p>
    <p className="mt-4 text-slate-600">Our numbers come from deterministic calculations on your own account data. AI is used to interpret and explain them, never to invent them.</p>
  </main><Footer /></>);
}
