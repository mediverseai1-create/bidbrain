import { Header, Footer } from "../components";
import { posts } from "@/lib/content";
export default function Resources() {
  return (<><Header /><main className="max-w-4xl mx-auto px-6 py-16">
    <h1 className="text-5xl font-bold">Resources</h1>
    <div className="mt-10 grid gap-4">{posts.map(p => <div key={p.title} className="border rounded-2xl p-6"><h2 className="font-semibold text-xl">{p.title}</h2><p className="text-slate-600 mt-1">{p.blurb}</p></div>)}</div>
  </main><Footer /></>);
}
