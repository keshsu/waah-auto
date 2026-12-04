import Link from "next/link";
import { BikeVisual } from "@/components/BikeVisual";
import type { Bike } from "@/lib/types";
import { bikeDisplayName, formatNpr } from "@/lib/format";

export function BikeCard({ bike }: { bike: Bike }) {
  return (
    <Link
      href={`/bikes/${bike.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-[var(--border)] bg-white transition duration-300 hover:-translate-y-1 hover:border-[var(--ink)] hover:shadow-[0_18px_40px_rgba(15,15,15,0.1)]"
    >
      <BikeVisual bike={bike} className="h-36 rounded-none" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-deep)]">
            {bike.brand}
          </div>
          {bike.sampleData ? (
            <div className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[10px] text-[var(--mist)]">
              Sample price
            </div>
          ) : null}
        </div>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--ink)]">
          {bikeDisplayName(bike.brand, bike.model)}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--soft)]">
          {bike.summary}
        </p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div>
            <div className="text-[11px] uppercase tracking-wide text-[var(--mist)]">
              Nepal list
            </div>
            <div className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink)]">
              {formatNpr(bike.currentPriceNpr)}
            </div>
          </div>
          <span className="text-sm font-semibold text-[var(--ink)] transition group-hover:translate-x-0.5">
            Open →
          </span>
        </div>
      </div>
    </Link>
  );
}
