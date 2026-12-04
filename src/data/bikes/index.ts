import type { Bike } from "@/lib/types";
import bajajPulsarN160 from "./bajaj-pulsar-n160.json";
import bajajPulsarNs200 from "./bajaj-pulsar-ns200.json";
import yamahaMt15 from "./yamaha-mt-15.json";
import hondaShine125 from "./honda-shine-125.json";
import royalEnfieldHunter350 from "./royal-enfield-hunter-350.json";
import ktm200Duke from "./ktm-200-duke.json";
import tvsApacheRtr160 from "./tvs-apache-rtr-160.json";
import heroXpulse200 from "./hero-xpulse-200.json";
import suzukiGixxerSf from "./suzuki-gixxer-sf.json";
import yamahaFzS from "./yamaha-fz-s.json";

export const bikes: Bike[] = [
  bajajPulsarN160,
  bajajPulsarNs200,
  yamahaMt15,
  hondaShine125,
  royalEnfieldHunter350,
  ktm200Duke,
  tvsApacheRtr160,
  heroXpulse200,
  suzukiGixxerSf,
  yamahaFzS,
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
