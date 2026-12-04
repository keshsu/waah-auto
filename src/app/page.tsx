import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { BikeCard } from "@/components/BikeCard";
import { CreatorJourney } from "@/components/CreatorJourney";
import {
  getArticlesByCategory,
  getFeaturedArticles,
} from "@/data/articles";
import { getAllBikes } from "@/data/bikes";
import { SITE } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedArticles(4);
  const rankings = getArticlesByCategory("ranking").slice(0, 2);
  const upcoming = getArticlesByCategory("upcoming").slice(0, 1);
  const bikes = getAllBikes().slice(0, 6);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ink)] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 55% at 78% 18%, rgba(200,240,0,0.22), transparent 55%), linear-gradient(180deg, #141414 0%, #0f0f0f 55%, #080808 100%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-20">
          <p className="waah-rise text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--signal)]">
            {SITE.brandFamily}
          </p>
          <p className="waah-rise mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[var(--signal)] sm:text-6xl">
            {SITE.name}
          </p>
          <h1 className="waah-rise-delay mt-5 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            You need Nepal bike truth. You leave with a story and a graphic.
          </h1>
          <p className="waah-rise-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-[#cfcfcf] sm:text-lg">
            Why you are here: research before you buy — or before you post.
            Collect rankings, upcoming intel, and downloadable PNG cards. That is
            the Waah Auto idea.
          </p>
          <div className="waah-rise-delay-2 mt-9 flex flex-wrap gap-3">
            <Link
              href="#creator-path"
              className="rounded-xl bg-[var(--signal)] px-6 py-3 text-sm font-bold text-[var(--ink)] hover:brightness-110"
            >
              See the creator path
            </Link>
            <Link
              href="/research"
              className="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-[var(--signal)] hover:text-[var(--signal)]"
            >
              Authentic scrape desk
            </Link>
            <Link
              href="/news"
              className="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-[var(--signal)] hover:text-[var(--signal)]"
            >
              Read news
            </Link>
          </div>
        </div>
      </section>

      <div id="creator-path">
        <CreatorJourney />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[var(--ink)]">
              Latest from the desk
            </h2>
            <p className="mt-1 text-[var(--soft)]">
              Guides and stories first — then tools.
            </p>
          </div>
          <Link href="/news" className="text-sm font-semibold text-[var(--ink)]">
            All news →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--muted)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[var(--ink)]">
              Rankings that get shared
            </h2>
            <p className="mt-2 text-sm text-[var(--soft)]">
              Most selling and most expensive — built for search and Shorts.
            </p>
            <div className="mt-5 grid gap-4">
              {rankings.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <Link
              href="/rankings"
              className="mt-4 inline-block text-sm font-semibold text-[var(--ink)]"
            >
              All rankings →
            </Link>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[var(--ink)]">
              Upcoming in Nepal
            </h2>
            <p className="mt-2 text-sm text-[var(--soft)]">
              Watchlist with honest status — no fake launch dates.
            </p>
            <div className="mt-5 grid gap-4">
              {upcoming.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <Link
              href="/upcoming"
              className="mt-4 inline-block text-sm font-semibold text-[var(--ink)]"
            >
              Upcoming hub →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[var(--ink)]">
              Research tools
            </h2>
            <p className="mt-1 text-[var(--soft)]">
              After the story — search models, compare, download graphics.
            </p>
          </div>
          <div className="flex gap-3 text-sm font-semibold">
            <Link href="/bikes">Bike search →</Link>
            <Link href="/compare">Compare →</Link>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => (
            <BikeCard key={bike.slug} bike={bike} />
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--ink)] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">
              Digital marketing that compounds
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#cfcfcf]">
              Rank for Nepal bike questions. Clip graphs into Reels. Send readers
              back to Waah Auto for the next update.
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex shrink-0 rounded-xl bg-[var(--signal)] px-6 py-3 text-sm font-bold text-[var(--ink)] hover:brightness-110"
          >
            Start with news
          </Link>
        </div>
      </section>
    </div>
  );
}
