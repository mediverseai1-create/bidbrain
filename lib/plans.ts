export const plans = [
  { name: "Free", price: 0, link: "/signup", cta: "Sign up free", features: ["1 ad account", "Weekly waste scan", "10 AI credits / month"] },
  { name: "Growth", price: 47, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH!, cta: "Upgrade to Growth", features: ["3 ad accounts", "Daily budget guard", "Creative generator", "200 AI credits"] },
  { name: "Scale", price: 57, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE!, cta: "Upgrade to Scale", features: ["10 ad accounts", "Competitor ad library", "Automated rules", "1,000 AI credits"] },
  { name: "Pro", price: 97, link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO!, cta: "Upgrade to Pro", features: ["Unlimited accounts", "Team seats", "Priority support", "5,000 AI credits"] },
];

export const creditLimits: Record<string, number> = { free: 10, growth: 200, scale: 1000, pro: 5000 };
export const amountToPlan: Record<number, string> = { 4700: "growth", 5700: "scale", 9700: "pro" };
