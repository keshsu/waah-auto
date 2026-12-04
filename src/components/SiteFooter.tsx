import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/15 bg-[var(--ink)] text-[#d4d4d4]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex gap-3">
          <Image
            src="/brand/waah-mark.png"
            alt=""
            width={40}
            height={40}
            className="mt-0.5 h-10 w-10 shrink-0 rounded-md bg-black p-1"
          />
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
              {SITE.name}
            </p>
            <p className="mt-1 max-w-md text-sm leading-relaxed">
              Nepal bike news, rankings, and research graphics. Same family as{" "}
              {SITE.brandFamily} — built to win search and creator distribution.
            </p>
            <p className="mt-3 text-xs text-[var(--mist)]">© 2026 {SITE.name}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/news" className="hover:text-[var(--signal)]">
            News
          </Link>
          <Link href="/rankings" className="hover:text-[var(--signal)]">
            Rankings
          </Link>
          <Link href="/bikes" className="hover:text-[var(--signal)]">
            Bikes
          </Link>
          <Link href="/about" className="hover:text-[var(--signal)]">
            Sourcing
          </Link>
          <a
            href={SITE.shopUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--signal)]"
          >
            Shop
          </a>
          <span className="text-[var(--mist)]">{SITE.urlHint}</span>
        </div>
      </div>
    </footer>
  );
}
