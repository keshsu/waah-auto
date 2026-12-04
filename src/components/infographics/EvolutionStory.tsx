import type { Bike, EvolutionEra } from "@/lib/types";
import { bikeDisplayName } from "@/lib/format";
import { InfographicCredit } from "./InfographicCredit";

type Props = {
  bike: Bike;
  eras: EvolutionEra[];
  cardId: string;
};

export function EvolutionStory({ bike, eras, cardId }: Props) {
  const first = eras[0];
  const last = eras[eras.length - 1];

  return (
    <div
      id={cardId}
      className="w-full max-w-[1200px] rounded-xl border border-[var(--border)] bg-white p-6 text-[var(--ink)] shadow-sm"
      style={{ width: 1200 }}
    >
      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signal-deep)]">
        Evolution · Then → Now · Nepal
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
        {bike.lineageName ?? bikeDisplayName(bike.brand, bike.model)}
      </h3>
      <p className="mt-1 text-sm text-[var(--soft)]">
        {first ? (
          <>
            From <strong>{first.eraLabel}</strong> ({first.year}) to{" "}
            <strong>{last?.eraLabel}</strong> ({last?.year}) — so viewers feel
            the change, not just a price.
          </>
        ) : (
          "Model evolution story"
        )}
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        {first ? <EraPanel era={first} tone="then" /> : null}
        <div className="flex items-center justify-center px-2">
          <div className="rounded-full bg-[var(--ink)] px-3 py-2 text-xs font-bold text-[var(--signal)]">
            THEN → NOW
          </div>
        </div>
        {last && last !== first ? <EraPanel era={last} tone="now" /> : null}
      </div>

      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {eras.map((era, index) => (
          <li
            key={`${era.year}-${era.eraLabel}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--mist)]">
                Step {index + 1}
              </span>
              <span className="text-sm font-bold text-[var(--signal-deep)]">
                {era.year}
              </span>
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-base font-bold">
              {era.eraLabel}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--soft)]">
              <span className="font-semibold text-[var(--ink)]">Look: </span>
              {era.look}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--soft)]">
              <span className="font-semibold text-[var(--ink)]">Changed: </span>
              {era.whatChanged}
            </p>
          </li>
        ))}
      </ol>
      <InfographicCredit />
    </div>
  );
}

function EraPanel({
  era,
  tone,
}: {
  era: EvolutionEra;
  tone: "then" | "now";
}) {
  const isThen = tone === "then";
  return (
    <div
      className={`overflow-hidden rounded-xl border ${
        isThen
          ? "border-[var(--border)] bg-[#f0f0f0]"
          : "border-[var(--ink)] bg-[var(--ink)] text-white"
      }`}
    >
      <div
        className={`relative flex h-40 items-end p-4 ${
          isThen
            ? "bg-gradient-to-br from-[#bbb] via-[#ddd] to-[#eee]"
            : "bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#c8f000]/40"
        }`}
      >
        {era.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={era.imageUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        ) : null}
        <div className="relative">
          <div
            className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
              isThen ? "text-[#555]" : "text-[var(--signal)]"
            }`}
          >
            {isThen ? "The past" : "Now on the road"}
          </div>
          <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold">
            {era.year} · {era.eraLabel}
          </div>
        </div>
      </div>
      <div className={`p-4 text-sm leading-relaxed ${isThen ? "text-[var(--soft)]" : "text-[#d4d4d4]"}`}>
        <p>{era.vibe}</p>
        <p className="mt-2 text-xs opacity-90">{era.look}</p>
      </div>
    </div>
  );
}
