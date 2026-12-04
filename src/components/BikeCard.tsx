import Link from "next/link";
import type { Bike } from "@/lib/types";
import { bikeDisplayName, formatNpr } from "@/lib/format";

export function BikeCard({ bike }: { bike: Bike }) {
  return (
    <Link
      href={`/bikes/${bike.slug}`}
      className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-600 hover:shadow-md"
    >
      <div className="text-xs font-semibold uppercase tracking-wide text-teal-700">
        {bike.brand} · {bike.category}
      </div>
      <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
        {bikeDisplayName(bike.brand, bike.model)}
      </h2>
      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{bike.summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-900">
          {formatNpr(bike.currentPriceNpr)}
        </span>
        <span className="text-teal-700">View + download →</span>
      </div>
    </Link>
  );
}
