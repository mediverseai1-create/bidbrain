"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/useAuth";
import Logo from "../Logo";
const nav = [["Overview", "/dashboard"], ["Campaigns", "/dashboard/campaigns"], ["Decision Engine", "/dashboard/insights"], ["Creative Studio", "/dashboard/creative"], ["Billing", "/dashboard/billing"]];
export default function Layout({ children }: { children: React.ReactNode }) {
  const user = useAuth(); const router = useRouter(); const path = usePathname();
  if (!user) return <main className="min-h-screen grid place-content-center justify-items-center gap-4"><Logo /><p className="text-sm text-slate-600">Loading your workspace.</p></main>;
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <aside className="lg:w-60 bg-slate-950 text-slate-300 p-4 lg:p-5 flex flex-col gap-4">
        <Logo light />
        <nav className="flex flex-wrap lg:flex-col gap-1 text-sm">{nav.map(([l, h]) => <Link key={h} href={h} className={`rounded-lg px-3 py-2 hover:bg-slate-800 ${path === h ? "bg-indigo-600 text-white" : ""}`}>{l}</Link>)}</nav>
        <div className="lg:mt-auto text-xs break-all">{user.email}
          <button className="block underline mt-2 cursor-pointer" onClick={async () => { await supabase.auth.signOut(); router.push("/"); }}>Log out</button></div>
      </aside>
      <main className="flex-1 min-w-0 p-4 sm:p-10 bg-slate-50">{children}</main>
    </div>
  );
}
