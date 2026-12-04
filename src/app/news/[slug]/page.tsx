import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BikeCard } from "@/components/BikeCard";
import { getArticleBySlug } from "@/data/articles";
import { getBikeBySlug } from "@/data/bikes";
import { CATEGORY_LABEL } from "@/lib/content-types";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.seoDescription,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = article.relatedBikeSlugs
    .map((bikeSlug) => getBikeBySlug(bikeSlug))
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/news" className="text-sm font-semibold text-[var(--ink)]">
        ← All news
      </Link>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--signal-deep)]">
        {CATEGORY_LABEL[article.category]} · {article.publishedAt} ·{" "}
        {article.readMinutes} min
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-[var(--ink)]">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-[var(--soft)]">
        {article.excerpt}
      </p>
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--ink)]">
        {article.body.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/compare"
          className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Compare bikes
        </Link>
        <Link
          href="/bikes"
          className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)]"
        >
          Search catalog
        </Link>
      </div>

      {related.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink)]">
            Related models
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map(
              (bike) => bike && <BikeCard key={bike.slug} bike={bike} />,
            )}
          </div>
        </section>
      ) : null}
    </article>
  );
}
