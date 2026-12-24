import "./globals.css";
export const metadata = { title: "BidBrain: AI decision engine for Meta advertising", description: "BidBrain analyzes campaign performance, forecasts wasted spend, decides the next budget move and generates new creative for advertising teams." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
