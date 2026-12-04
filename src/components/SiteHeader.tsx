import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-[#0b1220] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="group">
          <span className="block font-[family-name:var(--font-display)] text-2xl tracking-tight">
            {SITE.name}
          </span>
          <span className="block text-xs text-teal-300/90 group-hover:text-teal-200">
            Nepal bike research
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
          <Link href="/" className="hover:text-white">
            Bikes
          </Link>
          <Link href="/compare" className="hover:text-white">
            Compare
          </Link>
          <Link href="/about" className="hover:text-white">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
