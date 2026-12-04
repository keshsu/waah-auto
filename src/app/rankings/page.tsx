import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticlesByCategory } from "@/data/articles";

export const metadata: Metadata = {
  title: "Nepal bike rankings",
  description:
    "Most selling and most expensive bikes in Nepal — Waah Auto rankings for SEO and creators.",
};

export default function RankingsPage() {
  const articles = getArticlesByCategory("ranking");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--ink)]">
        Rankings
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--soft)]">
        Most selling. Most expensive. Shareable lists that pull search traffic
        and feed Shorts — then send people into compare tools.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
