import { createClient } from "@supabase/supabase-js";
import { creditLimits } from "./plans";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
export const admin = () => createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
export async function authed(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /i, "");
  if (!token) return null;
  const db = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data } = await db.auth.getUser(token);
  return data.user ? { user: data.user, db } : null;
}
export async function usage(userId: string) {
  const a = admin();
  const { data: p } = await a.from("profiles").select("plan").eq("user_id", userId).maybeSingle();
  const plan = p?.plan ?? "free";
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await a.from("ai_generations").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", start.toISOString());
  return { plan, used: count ?? 0, limit: creditLimits[plan] };
}
export async function gemini(prompt: string, json = false): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY not configured");
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: json ? { responseMimeType: "application/json" } : {} }),
  });
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const j = await res.json();
  const t = j.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!t) throw new Error("Empty AI response");
  return t;
}
