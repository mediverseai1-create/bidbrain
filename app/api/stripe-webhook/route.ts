import { createHmac, timingSafeEqual } from "crypto";
import { admin } from "@/lib/server";
import { amountToPlan } from "@/lib/plans";
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("Not configured", { status: 503 });
  const raw = await req.text();
  const sig = req.headers.get("stripe-signature") ?? "";
  const t = /t=(\d+)/.exec(sig)?.[1];
  const v1 = [...sig.matchAll(/v1=([a-f0-9]+)/g)].map(m => m[1]);
  if (!t || Math.abs(Date.now() / 1000 - Number(t)) > 300) return new Response("Bad signature", { status: 400 });
  const exp = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  if (!v1.some(s => s.length === exp.length && timingSafeEqual(Buffer.from(s), Buffer.from(exp)))) return new Response("Bad signature", { status: 400 });
  const ev = JSON.parse(raw);
  if (ev.type === "checkout.session.completed") {
    const s = ev.data.object;
    const plan = amountToPlan[s.amount_total];
    if (s.payment_status === "paid" && plan && s.client_reference_id)
      await admin().from("profiles").upsert({ user_id: s.client_reference_id, plan, updated_at: new Date().toISOString() });
  }
  return new Response("ok");
}
