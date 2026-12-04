import type { Bike, EvolutionEra } from "@/lib/types";

/** Prefer curated evolution; fall back to journey so every model still tells then→now. */
export function getEvolutionEras(bike: Bike): EvolutionEra[] {
  if (bike.evolution && bike.evolution.length > 0) {
    return bike.evolution;
  }

  return bike.journey.map((event, index, arr) => ({
    year: event.year,
    eraLabel: event.title,
    look:
      index === 0
        ? "Earlier presence on Nepal roads — simpler expectations."
        : index === arr.length - 1
          ? "What riders see and film today."
          : "Transitional generation on the street.",
    vibe: event.detail,
    whatChanged: event.detail,
  }));
}
