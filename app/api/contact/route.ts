import { createClient } from "@supabase/supabase-js";
export async function POST(req: Request) {
  const { email, message } = await req.json();
  if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || typeof message !== "string" || message.length < 3 || message.length > 5000)
    return Response.json({ error: "Invalid input" }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return Response.json({ error: "Not configured" }, { status: 503 });
  const { error } = await createClient(url, key).from("contact_messages").insert({ email, message });
  return error ? Response.json({ error: "Failed" }, { status: 500 }) : Response.json({ ok: true });
}
