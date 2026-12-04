import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {SITE.name}. Free infographics with visible credit.
        </p>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-slate-900">
            Sourcing policy
          </Link>
          <Link href="/compare" className="hover:text-slate-900">
            Compare bikes
          </Link>
        </div>
      </div>
    </footer>
  );
}
