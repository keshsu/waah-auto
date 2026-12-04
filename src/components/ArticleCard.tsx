import Link from "next/link";
import type { Article } from "@/lib/content-types";
import { CATEGORY_LABEL } from "@/lib/content-types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white transition hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[0_16px_40px_rgba(15,15,15,0.08)]"
    >
      <div className="flex h-36 items-end bg-[var(--ink)] p-4 text-white">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--signal)]">
            {CATEGORY_LABEL[article.category]}
          </div>
          <div className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold leading-snug">
            {article.heroLabel}
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-[var(--ink)] group-hover:underline">
          {article.title}
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--soft)]">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-[var(--mist)]">
          <span>{article.publishedAt}</span>
          <span>{article.readMinutes} min read</span>
        </div>
      </div>
    </Link>
  );
}
