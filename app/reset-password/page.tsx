"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Logo from "../Logo";
export default function Reset() {
  const [password, setPassword] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (!error) return router.push("/dashboard");
      setMsg(error.message === "Auth session missing!" ? "This link has expired. Request a new one from the sign-in page." : error.message);
    } catch { setMsg("We could not save your password. Try again."); }
    setBusy(false);
  }
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-50 p-4">
      <Logo />
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold">Set a new password</h1>
        <input type="password" required minLength={8} aria-label="New password" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} className="input" />
        <button className="btn w-full" disabled={busy}>Save password</button>
        {msg && <p role="status" className="text-sm text-indigo-700">{msg}</p>}
        <p className="text-sm"><Link href="/login" className="underline">Sign in</Link></p>
      </form>
    </main>
  );
}
