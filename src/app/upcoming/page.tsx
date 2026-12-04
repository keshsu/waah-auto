import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticlesByCategory } from "@/data/articles";

export const metadata: Metadata = {
  title: "Upcoming bikes in Nepal",
  description:
    "Upcoming and watchlist bikes for Nepal — honest status from Waah Auto.",
};

export default function UpcomingPage() {
  const articles = getArticlesByCategory("upcoming");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--ink)]">
        Upcoming
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--soft)]">
        India buzz ≠ Nepal availability. We track distributor reality, not rumor
        calendars.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
