import Link from "next/link";
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 text-xl font-semibold tracking-tight ${light ? "text-white" : "text-slate-950"}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#4f46e5" /><path d="M7 22l6-12h4l-6 12zM16 22l6-12h4l-6 12z" fill="#fff" /></svg>
      BidBrain
    </Link>
  );
}
