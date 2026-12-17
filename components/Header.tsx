import Link from "next/link";
import { Building2, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/70 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-900 text-white">
            <Building2 size={16} />
          </span>
          <span className="font-serif text-lg font-semibold">
            Aethel <span className="text-brand-600">HMS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-slate-500 md:flex">
          <Sparkles size={13} className="text-brand-500" />
          AetheloS • Facility Onboarding
        </div>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-slate-600 hover:text-ink">Home</Link>
          <Link href="/login" className="rounded-full bg-ink px-4 py-1.5 font-medium text-white hover:bg-brand-900">
            Portal Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
