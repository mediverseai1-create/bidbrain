export type Page = { slug: string; title: string; tagline: string; intro: string; points: [string, string][] };
export const tools: Page[] = [
  { slug: "waste-finder", title: "Waste Finder", tagline: "See where budget leaks before it drains.", intro: "BidBrain scans every campaign, ad set and ad for spend that brings no return and ranks the leaks by dollar impact.", points: [["Daily leak scan", "Flags ad sets with rising cost and falling conversions."], ["Dollar-ranked fixes", "Every finding shows how much you could recover."], ["One-click actions", "Pause, trim or move budget from the same screen."]] },
  { slug: "creative-studio", title: "Creative Studio", tagline: "Find a winning ad, then make it yours.", intro: "Browse public ad libraries for inspiration and let AI rebuild the concept around your brand voice and offer.", points: [["Ad library search", "Look up competitors by brand or keyword."], ["Concept rebuild", "Generate copy and angle variations for your product."], ["Saved inspirations", "Keep boards of ideas per brand."]] },
  { slug: "budget-guard", title: "Budget Guard", tagline: "Rules that watch spend around the clock.", intro: "Set conditions once and BidBrain pauses losers and scales winners automatically, with a log of every change.", points: [["Rule builder", "Combine cost, ROAS and frequency conditions."], ["Safe limits", "Daily caps stop runaway spend."], ["Audit trail", "See what changed and why."]] },
  { slug: "reports", title: "Performance Reports", tagline: "Clear answers, not a wall of metrics.", intro: "Pull campaign results into shareable reports that explain what moved and what to do next.", points: [["Live dashboards", "Spend, ROAS and CPA across accounts."], ["AI explanations", "Plain-language summaries of each shift."], ["CSV export", "Download any table."]] },
];
export const solutions: Page[] = [
  { slug: "ecommerce", title: "Ecommerce brands", tagline: "Scale product ads without scaling headcount.", intro: "Catalog-heavy stores get automatic budget shifts toward the products that sell.", points: [["Product-level insight", "Find best sellers and dead weight."], ["Seasonal rules", "Prepare budgets for peak weeks."], ["Fresh creative", "Rotate ads before fatigue sets in."]] },
  { slug: "agencies", title: "Agencies", tagline: "Run more clients with the same team.", intro: "Manage many ad accounts from one workspace with consistent rules and reporting.", points: [["Multi-account view", "Switch clients in a click."], ["Client reports", "Branded, shareable summaries."], ["Team roles", "Control who can edit what."]] },
  { slug: "lead-generation", title: "Lead generation", tagline: "Lower cost per lead, steadily.", intro: "Track lead cost by audience and creative and stop paying for low-quality clicks.", points: [["Cost per lead tracking", "Compare ad sets side by side."], ["Audience checks", "Spot fatigue early."], ["Creative testing", "Test new hooks weekly."]] },
];
export const posts = [
  { title: "How to read a Meta ads leak report", blurb: "A walkthrough of the first five numbers to check." },
  { title: "Rebuilding a competitor concept without copying it", blurb: "Borrow the angle, not the wording." },
  { title: "Budget rules that protect weekends", blurb: "Three safe automations for low-traffic days." },
];
