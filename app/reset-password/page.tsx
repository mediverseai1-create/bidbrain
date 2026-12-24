"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
export default function Reset() {
  const [password, setPassword] = useState(""); const [msg, setMsg] = useState(""); const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return setMsg(error.message === "Auth session missing!" ? "This link has expired. Request a new one from Sign in." : error.message);
    router.push("/dashboard");
  }
  return (
    <main className="min-h-screen grid place-items-center bg-slate-50">
      <form onSubmit={submit} className="bg-white p-8 rounded-2xl shadow w-96 space-y-4">
        <h1 className="text-2xl font-bold">Set a new password</h1>
        <input type="password" required minLength={8} placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded-lg p-3" />
        <button className="w-full rounded-full bg-black text-white py-3 font-semibold">Save password</button>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>
    </main>
  );
}
