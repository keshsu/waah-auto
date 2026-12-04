import type { Bike } from "@/lib/types";
import { bikeDisplayName } from "@/lib/format";
import { InfographicCredit } from "./InfographicCredit";

type Props = {
  bike: Bike;
  cardId: string;
};

export function JourneyCard({ bike, cardId }: Props) {
  return (
    <div
      id={cardId}
      className="w-full max-w-[1200px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm"
      style={{ width: 1200 }}
    >
      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#6f8800]">
        Model journey · Nepal
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        {bikeDisplayName(bike.brand, bike.model)}
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Timeline for creators ·{" "}
        {bike.sampleData ? "Sample narrative — refine with verified sources" : "Curated"}
      </p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-3">
        {bike.journey.map((event) => (
          <li
            key={`${event.year}-${event.title}`}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <div className="text-sm font-semibold text-[#0f0f0f]">{event.year}</div>
            <div className="mt-1 font-medium text-slate-900">{event.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {event.detail}
            </p>
          </li>
        ))}
      </ol>
      <InfographicCredit />
    </div>
  );
}
