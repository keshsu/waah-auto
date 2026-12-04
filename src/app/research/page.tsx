import type { Metadata } from "next";
import Link from "next/link";
import { getLatestResearch } from "@/data/research";

export const metadata: Metadata = {
  title: "Authentic research scrape",
  description:
    "How Waah Auto scrapes public Nepal bike sources with citations — raw log, draft signals, human verify, then publish.",
};

export default function ResearchPage() {
  const latest = getLatestResearch();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--signal-deep)]">
        Authenticity pipeline
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--ink)]">
        We scrape — and we make it count
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--soft)]">
        Public Nepal sources are pulled with full citation, stored as raw
        research, then verified before anything becomes Waah Auto “truth.”
        Scraping without authenticity is noise. Scraping with dates, URLs, and a
        verify step is a product.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {latest.pipeline.map((step) => (
          <div
            key={step}
            className="rounded-2xl border border-[var(--border)] bg-white p-4 text-sm leading-relaxed text-[var(--ink)]"
          >
            {step}
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink)]">
            Latest pull
          </h2>
          <p className="mt-1 text-sm text-[var(--soft)]">
            Scraped at {new Date(latest.scrapedAt).toLocaleString("en-NP")} ·{" "}
            {latest.sourcesOk}/{latest.sourcesAttempted} sources ok
          </p>
        </div>
        <p className="text-sm text-[var(--mist)]">
          Run locally: <code className="text-[var(--ink)]">npm run scrape</code>
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {latest.results.map((result) => (
          <article
            key={result.id}
            className="rounded-2xl border border-[var(--border)] bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
                {result.name}
              </h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  result.ok
                    ? "bg-[var(--signal)] text-[var(--ink)]"
                    : "bg-[#ffe0e0] text-[#8a1f1f]"
                }`}
              >
                {result.ok ? "Cited pull OK" : "Source unavailable"}
              </span>
            </div>
            <a
              href={result.url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-sm font-medium text-[var(--signal-deep)] underline"
            >
              {result.url}
            </a>
            {result.ok ? (
              <>
                <p className="mt-3 text-sm text-[var(--soft)]">
                  {result.description || result.title}
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--mist)]">
                      Headlines captured
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[var(--ink)]">
                      {(result.topHeadings || []).slice(0, 5).map((h) => (
                        <li key={h.text}>• {h.text}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--mist)]">
                      Price strings seen
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[var(--ink)]">
                      {(result.priceMentions || []).length > 0 ? (
                        (result.priceMentions || []).map((p) => (
                          <li key={p}>• {p}</li>
                        ))
                      ) : (
                        <li className="text-[var(--mist)]">
                          None extracted on this page
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
                {result.rawFile ? (
                  <p className="mt-3 text-xs text-[var(--mist)]">
                    Raw log: {result.rawFile} · stage=raw · verified=false
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mt-3 text-sm text-[#8a1f1f]">
                {result.error || "Fetch failed"} — we keep the failure in the
                research log so authenticity stays honest.
              </p>
            )}
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--ink)] p-6 text-white">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
          How this becomes evolution + graphics
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#d4d4d4]">
          Headlines and price strings are draft signals only. Editors promote
          verified points into model pages, then→now evolution eras, and
          downloadable PNGs. That is “scrape with authenticity.”
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/bikes/bajaj-pulsar-n160"
            className="rounded-xl bg-[var(--signal)] px-4 py-2 text-sm font-bold text-[var(--ink)]"
          >
            See evolution example
          </Link>
          <Link
            href="/news"
            className="rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold"
          >
            Editorial desk
          </Link>
        </div>
      </div>
    </div>
  );
}
