"use client";

import { useMemo, useState } from "react";
import { BikeCard } from "@/components/BikeCard";
import type { Bike } from "@/lib/types";

type Props = {
  bikes: Bike[];
};

export function BikeSearch({ bikes }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set(bikes.map((bike) => bike.category));
    return ["All", ...Array.from(set).sort()];
  }, [bikes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bikes.filter((bike) => {
      const categoryOk = category === "All" || bike.category === category;
      if (!categoryOk) return false;
      if (!q) return true;
      const haystack = `${bike.brand} ${bike.model} ${bike.category} ${bike.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [bikes, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center">
        <label className="flex-1 text-sm">
          <span className="mb-1 block font-medium text-[var(--soft)]">
            Search Nepal bikes
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Dio, Pulsar, scooter, EV…"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--muted)] px-4 py-2.5 outline-none ring-[var(--signal)] focus:ring-2"
          />
        </label>
        <label className="text-sm sm:w-48">
          <span className="mb-1 block font-medium text-[var(--soft)]">
            Category
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--muted)] px-4 py-2.5 outline-none ring-[var(--signal)] focus:ring-2"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 text-sm text-[var(--mist)]">
        Showing {filtered.length} of {bikes.length} models
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((bike) => (
          <BikeCard key={bike.slug} bike={bike} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-[var(--border)] bg-white p-8 text-center text-[var(--soft)]">
          No bikes match that search. Try a brand name or category.
        </p>
      ) : null}
    </div>
  );
}
