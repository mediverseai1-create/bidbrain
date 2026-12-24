import Link from "next/link";
import Logo from "./Logo";
const nav = [["Waste Intelligence", "/tools/waste-intelligence"], ["Decision Engine", "/tools/decision-engine"], ["Creative Studio", "/tools/creative-studio"], ["Pricing", "/pricing"]];
export function Header() {
  return (
    <header className="relative flex items-center justify-between gap-3 px-4 sm:px-8 py-4 bg-white">
      <div className="flex items-center gap-10">
        <Logo />
        <nav className="hidden lg:flex gap-7 text-sm">{nav.map(([l, h]) => <Link key={h} href={h} className="hover:text-indigo-600">{l}</Link>)}</nav>
      </div>
      <div className="flex items-center gap-3">
        <Link href="/login" className="hidden sm:inline text-sm font-semibold">Sign in</Link>
        <Link href="/signup" className="btn">Sign up</Link>
        <details className="lg:hidden">
          <summary className="list-none cursor-pointer p-2" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2"><path d="M3 6h16M3 11h16M3 16h16" /></svg></summary>
          <nav className="absolute inset-x-0 top-full z-20 bg-white border-y border-slate-200 p-5 flex flex-col gap-4 text-sm">
            {[...nav, ["Sign in", "/login"]].map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 px-6 sm:px-10 py-12 mt-24 text-sm">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div><Logo light /><p className="mt-3 max-w-xs">The AI decision engine for Meta advertising teams.</p></div>
        <nav className="flex flex-wrap gap-x-7 gap-y-3 content-start">
          {[...nav, ["Ecommerce", "/solutions/ecommerce"], ["Agencies", "/solutions/agencies"], ["Lead generation", "/solutions/lead-generation"], ["About", "/about"], ["Sign in", "/login"], ["Sign up", "/signup"]].map(([l, h]) => <Link key={h} href={h} className="hover:text-white">{l}</Link>)}
        </nav>
      </div>
      <p className="max-w-6xl mx-auto mt-10">© {new Date().getFullYear()} BidBrain</p>
    </footer>
  );
}
export function Cta() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/signup" className="btn-light">Sign up</Link>
      <Link href="/login" className="btn-light">Sign in</Link>
    </div>
  );
}
