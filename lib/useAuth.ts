"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "./supabase";
import type { User } from "@supabase/supabase-js";
export function useAuth() {
  const [user, setUser] = useState<User | null>(null); const router = useRouter();
  useEffect(() => { supabase.auth.getUser().then(({ data }) => data.user ? setUser(data.user) : router.replace("/login")); }, [router]);
  return user;
}
export async function api(path: string, body?: unknown) {
  const { data } = await supabase.auth.getSession();
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify(body ?? {}) });
  return { ok: res.ok, data: await res.json() };
}
