import type { Bike } from "@/lib/types";
import bajajPulsarN160 from "./bajaj-pulsar-n160.json";
import bajajPulsarNs200 from "./bajaj-pulsar-ns200.json";
import bajajPulsarN250 from "./bajaj-pulsar-n250.json";
import bajajChetak from "./bajaj-chetak.json";
import yamahaMt15 from "./yamaha-mt-15.json";
import hondaShine125 from "./honda-shine-125.json";
import hondaDio125 from "./honda-dio-125.json";
import royalEnfieldHunter350 from "./royal-enfield-hunter-350.json";
import ktm200Duke from "./ktm-200-duke.json";
import tvsApacheRtr160 from "./tvs-apache-rtr-160.json";
import tvsRaider125 from "./tvs-raider-125.json";
import tvsNtorq150 from "./tvs-ntorq-150.json";
import heroXpulse200 from "./hero-xpulse-200.json";
import suzukiGixxerSf from "./suzuki-gixxer-sf.json";
import yamahaFzS from "./yamaha-fz-s.json";
import benelliTrk502 from "./benelli-trk-502.json";

export const bikes: Bike[] = [
  bajajPulsarN160,
  bajajPulsarNs200,
  bajajPulsarN250,
  bajajChetak,
  yamahaMt15,
  hondaShine125,
  hondaDio125,
  royalEnfieldHunter350,
  ktm200Duke,
  tvsApacheRtr160,
  tvsRaider125,
  tvsNtorq150,
  heroXpulse200,
  suzukiGixxerSf,
  yamahaFzS,
  benelliTrk502,
] as Bike[];

export function getAllBikes(): Bike[] {
  return bikes;
}

export function getBikeBySlug(slug: string): Bike | undefined {
  return bikes.find((bike) => bike.slug === slug);
}

export function getAllSlugs(): string[] {
  return bikes.map((bike) => bike.slug);
}

export function searchBikes(query: string): Bike[] {
  const q = query.trim().toLowerCase();
  if (!q) return bikes;
  return bikes.filter((bike) => {
    const haystack = [
      bike.brand,
      bike.model,
      bike.category,
      bike.summary,
      String(bike.specs.engineCc),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
