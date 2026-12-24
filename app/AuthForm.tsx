"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    const { error, data } = mode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (error) return setMsg(error.message);
    if (mode === "signup" && !data.session) return setMsg("Check your email to confirm your account.");
    router.push("/dashboard");
  }
  async function reset() {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
    setMsg(error ? error.message : "Password reset email sent.");
  }
  return (
    <main className="min-h-screen grid place-items-center bg-slate-50">
      <form onSubmit={submit} className="bg-white p-8 rounded-2xl shadow w-96 space-y-4">
        <h1 className="text-2xl font-bold">{mode === "signup" ? "Create your account" : "Sign in"}</h1>
        <input className="w-full border rounded-lg p-3" type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} />
        <input className="w-full border rounded-lg p-3" type="password" placeholder="Password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} />
        <button className="w-full rounded-full bg-black text-white py-3 font-semibold">{mode === "signup" ? "Sign up free" : "Sign in"}</button>
        {mode === "login" && <button type="button" onClick={reset} className="text-sm underline">Forgot password?</button>}
        {msg && <p className="text-sm text-red-600">{msg}</p>}
        <p className="text-sm">{mode === "signup" ? <>Have an account? <Link href="/login" className="underline">Sign in</Link></> : <>New here? <Link href="/signup" className="underline">Sign up</Link></>}</p>
      </form>
    </main>
  );
}
