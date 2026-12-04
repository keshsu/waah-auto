import type { Metadata } from "next";
import { BikeSearch } from "@/components/BikeSearch";
import { getAllBikes } from "@/data/bikes";

export const metadata: Metadata = {
  title: "Search Nepal bikes",
  description:
    "Search and filter Nepal bikes by brand, category, and model — then open price history and downloads.",
};

export default function BikesIndexPage() {
  const bikes = getAllBikes();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--ink)]">
        Bike catalog
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--soft)]">
        Research database behind the news. Sample prices are labeled until
        dealer-verified.
      </p>
      <div className="mt-8">
        <BikeSearch bikes={bikes} />
      </div>
    </div>
  );
}
