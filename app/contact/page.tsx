"use client";
import { useState } from "react";
import { Header, Footer } from "../components";
export default function Contact() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    setMsg(r.ok ? "Thanks, we received your message." : "Could not send. Please try again.");
  }
  return (<><Header /><main className="max-w-xl mx-auto px-6 py-16">
    <h1 className="text-5xl font-bold">Contact support</h1>
    <form onSubmit={submit} className="mt-8 space-y-4">
      <input name="email" type="email" required placeholder="Email" className="w-full border rounded-lg p-3" />
      <textarea name="message" required placeholder="How can we help?" rows={5} className="w-full border rounded-lg p-3" />
      <button className="rounded-full bg-black text-white px-8 py-3 font-semibold">Send</button>
      {msg && <p className="text-sm">{msg}</p>}
    </form></main><Footer /></>);
}
