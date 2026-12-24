"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "./supabase";
import type { User } from "@supabase/supabase-js";
export function useAuth() {
  const [user, setUser] = useState<User | null>(null); const router = useRouter();
  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data }) => data.session ? setUser(data.session.user) : router.replace("/login" + location.hash))
      .catch(() => router.replace("/login"));
  }, [router]);
  return user;
}
export async function api(path: string, body?: unknown) {
  try {
    const { data } = await supabase.auth.getSession();
    const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify(body ?? {}), signal: AbortSignal.timeout(60000) });
    return { ok: res.ok, data: await res.json() };
  } catch {
    return { ok: false, data: { error: "The request did not complete. Try again." } };
  }
}
