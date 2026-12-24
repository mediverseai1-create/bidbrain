import { authed, admin, usage, gemini } from "@/lib/server";
import { analyze } from "@/lib/analysis";
export async function POST(req: Request) {
  const a = await authed(req);
  if (!a) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const u = await usage(a.user.id);
  if (u.used >= u.limit) return Response.json({ error: "Monthly AI credits used up. Upgrade your plan.", code: "LIMIT" }, { status: 402 });
  const { data: cs } = await a.db.from("campaigns").select("name,spend,impressions,clicks,conversions,revenue");
  if (!cs?.length) return Response.json({ error: "Add campaigns first." }, { status: 400 });
  const analysis = analyze(cs);
  try {
    const text = await gemini(`You are a Meta ads media buyer. Using ONLY the figures below (computed already; do not recalculate or invent numbers), explain in under 200 words what is wasting money and give 3 prioritized actions.\n${JSON.stringify(analysis)}`);
    await admin().from("ai_generations").insert({ user_id: a.user.id, kind: "insights", input: analysis, output: { text } });
    return Response.json({ analysis, text });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "AI failed", analysis }, { status: 502 });
  }
}
