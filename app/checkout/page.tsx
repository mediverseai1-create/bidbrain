"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { plans } from "@/lib/plans";
import Logo from "../Logo";
export default function Checkout() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const plan = plans.find(p => p.id === new URLSearchParams(location.search).get("plan") && p.price > 0);
    if (!plan?.link) { location.replace("/pricing"); return; }
    supabase.auth.getSession().then(({ data }) => {
      location.replace(data.session ? `${plan.link}?client_reference_id=${data.session.user.id}` : `/signup?plan=${plan.id}`);
    }).catch(() => setFailed(true));
  }, []);
  return <main className="min-h-screen grid place-content-center justify-items-center gap-4 p-6 text-center"><Logo /><p>{failed ? "Checkout could not open. Refresh the page to try again." : "Opening secure checkout."}</p></main>;
}
