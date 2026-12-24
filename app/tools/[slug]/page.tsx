import { notFound } from "next/navigation";
import { tools } from "@/lib/content";
import PageView from "../../PageView";
export function generateStaticParams() { return tools.map(p => ({ slug: p.slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = tools.find(x => x.slug === slug);
  if (!p) notFound(); return <PageView p={p} />;
}
