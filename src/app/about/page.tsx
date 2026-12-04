import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & sourcing",
  description: `How ${SITE.name} curates Nepal bike data and licenses downloadable infographics.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900">
        About {SITE.name}
      </h1>
      <p className="mt-4 text-slate-700 leading-relaxed">
        {SITE.name} is a personal Nepal auto research project. The goal is simple:
        help riders and content creators find clearer, more trustworthy bike
        context — especially price history and comparison assets — without
        relying on random social-media sellers.
      </p>

      <h2 className="mt-10 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
        Sourcing policy
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>No blind multi-site scraping for “truth.”</li>
        <li>v1 uses curated JSON you can edit and cite.</li>
        <li>
          Seed price points are marked as <strong>sample data</strong> until
          verified against dealer lists or primary sources.
        </li>
        <li>Every model page keeps a sources list for accountability.</li>
      </ul>

      <h2 className="mt-10 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
        Infographic license
      </h2>
      <p className="mt-3 text-slate-700 leading-relaxed">
        Downloads are free for content use with the visible {SITE.name} credit
        line left on the graphic. A clean / watermark-free Pro tier can come
        later.
      </p>
    </div>
  );
}
