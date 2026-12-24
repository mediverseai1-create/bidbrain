"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Logo from "./Logo";
function destination() {
  const plan = new URLSearchParams(location.search).get("plan");
  return plan && /^(growth|scale|pro)$/.test(plan) ? `/checkout?plan=${plan}` : "/dashboard";
}
const unreachable = "We could not reach the sign-in service. Check your connection and try again.";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [query, setQuery] = useState("");
  const router = useRouter(); const signup = mode === "signup";
  useEffect(() => {
    setQuery(location.search);
    if (location.hash.includes("error")) setMsg("That link has expired or was already used. Sign in, or request a new link.");
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(""); setBusy(true);
    try {
      const { error, data } = signup
        ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}${destination()}` } })
        : await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message);
      else if (signup && !data.session) setMsg("Check your inbox and open the confirmation link to activate your account.");
      else router.push(destination());
    } catch { setMsg(unreachable); }
    setBusy(false);
  }
  async function reset() {
    if (!email) return setMsg("Enter your work email first.");
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
      setMsg(error ? error.message : "Check your inbox for the password reset link.");
    } catch { setMsg(unreachable); }
  }
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-50 p-4">
      <Logo />
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold">{signup ? "Create your account" : "Sign in"}</h1>
        <input className="input" type="email" aria-label="Work email" placeholder="Work email" required value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" type="password" aria-label="Password" placeholder="Password (8 characters minimum)" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} />
        <button className="btn w-full" disabled={busy}>{signup ? "Create account" : "Sign in"}</button>
        {!signup && <button type="button" onClick={reset} className="text-sm underline cursor-pointer">Forgot password?</button>}
        {msg && <p role="status" className="text-sm text-indigo-700">{msg}</p>}
        <p className="text-sm">{signup ? "Already registered? " : "New to BidBrain? "}<Link className="underline" href={`${signup ? "/login" : "/signup"}${query}`}>{signup ? "Sign in" : "Sign up"}</Link></p>
      </form>
    </main>
  );
}
