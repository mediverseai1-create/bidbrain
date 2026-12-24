import { notFound } from "next/navigation";
import { solutions } from "@/lib/content";
import PageView from "../../PageView";
export function generateStaticParams() { return solutions.map(p => ({ slug: p.slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = solutions.find(x => x.slug === slug);
  if (!p) notFound(); return <PageView p={p} />;
}
