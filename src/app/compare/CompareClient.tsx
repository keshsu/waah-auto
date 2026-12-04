"use client";

import { useMemo, useState } from "react";
import { DownloadButton } from "@/components/DownloadButton";
import { CompareCard } from "@/components/infographics/CompareCard";
import type { Bike } from "@/lib/types";
import { bikeDisplayName } from "@/lib/format";

type Props = {
  bikes: Bike[];
  initialA: string;
  initialB: string;
};

export function CompareClient({ bikes, initialA, initialB }: Props) {
  const [aSlug, setASlug] = useState(initialA);
  const [bSlug, setBSlug] = useState(initialB);

  const a = useMemo(
    () => bikes.find((bike) => bike.slug === aSlug) ?? bikes[0],
    [aSlug, bikes],
  );
  const b = useMemo(
    () => bikes.find((bike) => bike.slug === bSlug) ?? bikes[1],
    [bSlug, bikes],
  );

  if (!a || !b) {
    return (
      <p className="mt-6 text-[var(--soft)]">Not enough bikes to compare.</p>
    );
  }

  const cardId = "compare-card";

  return (
    <div className="mt-8">
      <div className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--soft)]">Bike A</span>
          <select
            className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
            value={a.slug}
            onChange={(e) => setASlug(e.target.value)}
          >
            {bikes.map((bike) => (
              <option key={bike.slug} value={bike.slug}>
                {bikeDisplayName(bike.brand, bike.model)}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--soft)]">Bike B</span>
          <select
            className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2"
            value={b.slug}
            onChange={(e) => setBSlug(e.target.value)}
          >
            {bikes.map((bike) => (
              <option key={bike.slug} value={bike.slug}>
                {bikeDisplayName(bike.brand, bike.model)}
              </option>
            ))}
          </select>
        </label>
        <DownloadButton
          targetId={cardId}
          filename={`${a.slug}-vs-${b.slug}`}
          label="Download compare PNG"
        />
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <CompareCard a={a} b={b} cardId={cardId} />
      </div>
    </div>
  );
}
