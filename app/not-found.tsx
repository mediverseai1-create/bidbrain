import { Header, Footer } from "./components";
export default function NotFound() {
  return (<><Header /><main className="max-w-xl mx-auto px-6 py-28 text-center"><h1 className="text-4xl font-bold">Page not found</h1><p className="mt-3 text-slate-600">The address may be mistyped. Use the menu to continue.</p></main><Footer /></>);
}
