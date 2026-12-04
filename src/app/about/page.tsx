import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & sourcing",
  description: `How ${SITE.name} scrapes public Nepal bike sources with authenticity — cite, verify, then publish.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signal-deep)]">
        {SITE.brandFamily}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[var(--ink)]">
        About {SITE.name}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-[var(--soft)]">
        {SITE.name} is the vehicle-research face of {SITE.brandFamily}. We scrape
        public Nepal bike/auto sources — then make it count with citations,
        dates, human verification, evolution stories, and creator graphics.
      </p>
      <p className="mt-4 text-base leading-relaxed text-[var(--soft)]">
        Looking for parts and mounts instead? Visit{" "}
        <a
          href={SITE.shopUrl}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[var(--ink)] underline decoration-[var(--signal)] underline-offset-4 hover:text-[var(--signal-deep)]"
        >
          Waah Nepal on Pathao Shop
        </a>
        .
      </p>

      <h2 className="mt-12 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink)]">
        Authenticity scrape policy
      </h2>
      <ul className="mt-4 space-y-3 text-[var(--soft)]">
        <li className="border-l-2 border-[var(--signal)] pl-4">
          <strong>We do scrape</strong> public pages for headlines, links, and
          price strings — always with source URL + timestamp.
        </li>
        <li className="border-l-2 border-[var(--signal)] pl-4">
          Raw pulls stay in a research log. They are <strong>not</strong>{" "}
          auto-published as verified truth.
        </li>
        <li className="border-l-2 border-[var(--signal)] pl-4">
          Editors promote verified points into model pages, then→now evolution,
          and downloadable PNGs.
        </li>
        <li className="border-l-2 border-[var(--signal)] pl-4">
          Failed sources are logged honestly (e.g. site downtime) — authenticity
          includes saying when a pull failed.
        </li>
      </ul>

      <p className="mt-6">
        <Link
          href="/research"
          className="font-bold text-[var(--ink)] underline decoration-[var(--signal)] underline-offset-4"
        >
          Open the live research scrape desk →
        </Link>
      </p>

      <h2 className="mt-12 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink)]">
        Infographic license
      </h2>
      <p className="mt-4 leading-relaxed text-[var(--soft)]">
        Downloads are free for content use with the visible {SITE.name} credit
        left on the graphic. A clean watermark-free Pro tier can come later.
      </p>
    </div>
  );
}
