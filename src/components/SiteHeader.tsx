import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/news", label: "News" },
  { href: "/rankings", label: "Rankings" },
  { href: "/upcoming", label: "Upcoming" },
  { href: "/bikes", label: "Bikes" },
  { href: "/research", label: "Research" },
  { href: "/compare", label: "Compare" },
];

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-40">
      <div className="bg-[var(--ink)] text-[13px] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <p className="text-white/85">
            Nepal bike news · rankings · research graphics
          </p>
          <a
            href={SITE.shopUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--signal)] underline-offset-2 hover:underline"
          >
            Waah Nepal shop →
          </a>
        </div>
      </div>
      <header className="border-b border-[var(--border)] bg-white/95 text-[var(--ink)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="group flex min-w-0 items-center gap-2.5">
            <Image
              src="/brand/waah-mark.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-md bg-[var(--ink)] p-1"
              priority
            />
            <span className="min-w-0">
              <span className="block font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight sm:text-2xl">
                {SITE.name}
              </span>
              <span className="block truncate text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--mist)] group-hover:text-[var(--signal-deep)]">
                by {SITE.brandFamily}
              </span>
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm text-[var(--soft)] sm:gap-1.5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-2.5 py-1.5 hover:bg-[var(--muted)] hover:text-[var(--ink)] sm:px-3"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/about"
              className="rounded-xl bg-[var(--ink)] px-3 py-1.5 font-semibold text-white hover:bg-black"
            >
              About
            </Link>
          </nav>
        </div>
      </header>
    </div>
  );
}
