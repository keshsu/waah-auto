import type { Bike } from "@/lib/types";
import { bikeDisplayName, formatNpr } from "@/lib/format";
import { InfographicCredit } from "./InfographicCredit";

type Props = {
  a: Bike;
  b: Bike;
  cardId: string;
};

function SpecRow({
  label,
  left,
  right,
}: {
  label: string;
  left: string;
  right: string;
}) {
  return (
    <div className="grid grid-cols-3 gap-3 border-b border-slate-100 py-2 text-sm">
      <div className="font-medium text-slate-800">{left}</div>
      <div className="text-center text-xs uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="text-right font-medium text-slate-800">{right}</div>
    </div>
  );
}

export function CompareCard({ a, b, cardId }: Props) {
  return (
    <div
      id={cardId}
      className="w-full max-w-[1200px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm"
      style={{ width: 1200 }}
    >
      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#6f8800]">
        Head-to-head · Nepal
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        {bikeDisplayName(a.brand, a.model)} vs {bikeDisplayName(b.brand, b.model)}
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Creator comparison card
        {a.sampleData || b.sampleData
          ? " · Includes sample figures — verify before publishing"
          : ""}
      </p>

      <div className="mt-6">
        <SpecRow
          label="Price"
          left={formatNpr(a.currentPriceNpr)}
          right={formatNpr(b.currentPriceNpr)}
        />
        <SpecRow
          label="Engine"
          left={`${a.specs.engineCc} cc`}
          right={`${b.specs.engineCc} cc`}
        />
        <SpecRow
          label="Power"
          left={`${a.specs.powerBhp} bhp`}
          right={`${b.specs.powerBhp} bhp`}
        />
        <SpecRow
          label="Mileage"
          left={`${a.specs.mileageKmpl} km/l`}
          right={`${b.specs.mileageKmpl} km/l`}
        />
        <SpecRow label="ABS / safety" left={a.specs.abs} right={b.specs.abs} />
        <SpecRow label="Category" left={a.category} right={b.category} />
        <SpecRow
          label="Nepal launch"
          left={String(a.nepalLaunchYear)}
          right={String(b.nepalLaunchYear)}
        />
      </div>
      <InfographicCredit />
    </div>
  );
}
