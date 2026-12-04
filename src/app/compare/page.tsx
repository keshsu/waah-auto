import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareClient } from "./CompareClient";
import { getAllBikes } from "@/data/bikes";

export const metadata: Metadata = {
  title: "Compare bikes",
  description:
    "Compare Nepal bike prices and specs, then download a creator-ready comparison infographic.",
};

type Props = {
  searchParams: Promise<{ a?: string; b?: string }>;
};

async function CompareInner({ searchParams }: Props) {
  const bikes = getAllBikes();
  const params = await searchParams;
  const defaultA = params.a ?? bikes[0]?.slug ?? "";
  const defaultB = params.b ?? bikes[2]?.slug ?? bikes[1]?.slug ?? "";

  return <CompareClient bikes={bikes} initialA={defaultA} initialB={defaultB} />;
}

export default function ComparePage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--ink)]">
        Compare & download
      </h1>
      <p className="mt-2 max-w-2xl text-[var(--soft)]">
        Pick two Nepal bikes, review the card, and export a PNG for your content
        with Waah Auto credit included.
      </p>
      <Suspense
        fallback={
          <p className="mt-8 text-sm text-[var(--mist)]">Loading compare tools…</p>
        }
      >
        <CompareInner searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
