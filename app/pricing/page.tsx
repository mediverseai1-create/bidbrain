import { Header, Footer } from "../components";
import PlanCards from "../PlanCards";
export default function Pricing() {
  return (<><Header />
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl sm:text-5xl font-bold text-center tracking-tight">Scale intelligence with your spend.</h1>
      <p className="mt-4 text-center text-slate-600">Every plan includes the full AI engine. Choose the monthly volume your team needs.</p>
      <PlanCards />
    </main><Footer /></>);
}
