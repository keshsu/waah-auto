import Link from "next/link";
import { BikeCard } from "@/components/BikeCard";
import { getAllBikes } from "@/data/bikes";
import { SITE } from "@/lib/site";

export default function HomePage() {
  const bikes = getAllBikes();

  return (
    <div>
      <section className="border-b border-slate-200 bg-[radial-gradient(ellipse_at_top,_#134e4a_0%,_#0b1220_55%)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
            {SITE.name}
          </p>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            Nepal bike research with downloadable infographics
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            Price history graphs, model journeys, and A vs B cards — built for
            riders who want clarity and creators who need ready-to-post assets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/compare"
              className="rounded-md bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400"
            >
              Compare bikes
            </Link>
            <Link
              href="/about"
              className="rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              How we source truth
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
              Featured Nepal bikes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Seed models with sample NPR history — replace with verified figures
              as you research.
            </p>
          </div>
          <Link href="/compare" className="text-sm font-medium text-teal-700">
            Open compare →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => (
            <BikeCard key={bike.slug} bike={bike} />
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          {[
            {
              title: "Price graphs",
              body: "Download NPR hike/drop charts for Reels, Shorts, and thumbnails.",
            },
            {
              title: "Journey timelines",
              body: "Tell a model’s Nepal story visually — launch to today.",
            },
            {
              title: "Compare cards",
              body: "Side-by-side specs and price for honest creator research.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
