import { authed, admin, usage, gemini } from "@/lib/server";
export async function POST(req: Request) {
  const a = await authed(req);
  if (!a) return Response.json({ error: "Your session has expired. Sign in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const { product, audience, inspiration } = b as Record<string, string>;
  if (!product || product.length > 500 || (audience?.length ?? 0) > 500 || (inspiration?.length ?? 0) > 2000)
    return Response.json({ error: "Describe your product (max 500 chars)." }, { status: 400 });
  const u = await usage(a.user.id);
  if (u.used >= u.limit) return Response.json({ error: "You have used every AI run in this month's plan." }, { status: 402 });
  try {
    const raw = await gemini(`Write 3 original Meta ad variations. Product: ${product}\nAudience: ${audience || "general"}\nInspiration concept (reuse the angle only, never its wording): ${inspiration || "none"}\nReturn JSON array of objects with keys headline, primaryText, cta. Do not use em dashes or emojis.`, true);
    const variations = JSON.parse(raw);
    await admin().from("ai_generations").insert({ user_id: a.user.id, kind: "creative", input: { product, audience, inspiration }, output: variations });
    return Response.json({ variations });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Creative generation could not be completed. Try again in a moment." }, { status: 502 });
  }
}
