const all = ["Waste Intelligence", "AI Decision Engine", "Creative Studio", "CSV import"];
export const plans = [
  { id: "free", name: "Free", price: 0, credits: 10, link: "", features: ["10 AI runs per month", ...all] },
  { id: "growth", name: "Growth", price: 47, credits: 200, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "", features: ["200 AI runs per month", ...all] },
  { id: "scale", name: "Scale", price: 57, credits: 1000, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "", features: ["1,000 AI runs per month", ...all] },
  { id: "pro", name: "Pro", price: 97, credits: 5000, link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO ?? "", features: ["5,000 AI runs per month", ...all] },
];
export const creditLimits: Record<string, number> = Object.fromEntries(plans.map(p => [p.id, p.credits]));
export const amountToPlan: Record<number, string> = { 4700: "growth", 5700: "scale", 9700: "pro" };
