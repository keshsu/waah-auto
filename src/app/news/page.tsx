import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Nepal bike news",
  description:
    "Nepal bike news, launches, and price-watch stories from Waah Auto — built for riders, creators, and SEO.",
};

export default function NewsIndexPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--ink)]">
        News & stories
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--soft)]">
        Launches, price watch, and explainers — the content engine behind Waah
        Auto’s digital marketing vision.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
