"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/useAuth";
const nav = [["Overview", "/dashboard"], ["Campaigns", "/dashboard/campaigns"], ["AI Insights", "/dashboard/insights"], ["Creative Studio", "/dashboard/creative"], ["Billing", "/dashboard/billing"]];
export default function Layout({ children }: { children: React.ReactNode }) {
  const user = useAuth(); const router = useRouter();
  if (!user) return null;
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-slate-950 text-slate-300 p-5 flex flex-col gap-2">
        <Link href="/" className="text-white text-xl font-semibold mb-6">▞▞ bidbrain</Link>
        {nav.map(([l, h]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 hover:bg-slate-800">{l}</Link>)}
        <div className="mt-auto text-xs break-all">{user.email}
          <button className="block underline mt-2" onClick={async () => { await supabase.auth.signOut(); router.push("/"); }}>Sign out</button></div>
      </aside>
      <main className="flex-1 p-10 bg-slate-50">{children}</main>
    </div>
  );
}
