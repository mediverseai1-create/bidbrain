import Link from "next/link";
export function Header() {
  return (
    <header className="flex items-center justify-between px-10 py-5 bg-white">
      <div className="flex items-center gap-12">
        <Link href="/" className="text-2xl font-semibold tracking-tight">▞▞ bidbrain</Link>
        <nav className="hidden md:flex gap-8 text-[15px]">
          <Link href="/tools/waste-finder">Tools</Link><Link href="/solutions/ecommerce">Solutions</Link><Link href="/resources">Resources</Link><Link href="/pricing">Pricing</Link>
        </nav>
      </div>
      <div className="flex items-center gap-6">
        <Link href="/login" className="text-[15px]">Sign in</Link>
        <Link href="/signup" className="rounded-full bg-black text-white px-6 py-3 font-semibold">Sign up free →</Link>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 px-10 py-14 mt-20 grid md:grid-cols-5 gap-8 text-sm">
      <div><div className="text-white text-xl mb-3">bidbrain</div>An AI media buyer for your Meta ads.</div>
      <div><b className="text-white">Product</b><br/><Link href="/tools/waste-finder">Waste Finder</Link><br/><Link href="/tools/creative-studio">Creative Studio</Link><br/><Link href="/tools/budget-guard">Budget Guard</Link><br/><Link href="/tools/reports">Reports</Link><br/><Link href="/pricing">Pricing</Link></div>
      <div><b className="text-white">Company</b><br/><Link href="/about">About</Link><br/><Link href="/resources">Resources</Link><br/><Link href="/contact">Contact</Link><br/><Link href="/solutions/agencies">Agencies</Link><br/><Link href="/solutions/lead-generation">Lead gen</Link></div><div><b className="text-white">Account</b><br/><Link href="/login">Sign in</Link><br/><Link href="/signup">Sign up</Link></div>
      <div>© {new Date().getFullYear()} BidBrain</div>
    </footer>
  );
}
