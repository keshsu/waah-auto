export type PricePoint = {
  date: string;
  priceNpr: number;
  note?: string;
};

export type JourneyEvent = {
  year: number;
  title: string;
  detail: string;
};

/** Then → now generation beats for the Waah Auto evolution theme */
export type EvolutionEra = {
  year: number;
  eraLabel: string;
  look: string;
  vibe: string;
  whatChanged: string;
  imageUrl?: string;
};

export type BikeSpecs = {
  engineCc: number;
  powerBhp: number;
  mileageKmpl: number;
  fuelType: string;
  transmission: string;
  abs: string;
};

export type Bike = {
  slug: string;
  brand: string;
  model: string;
  category: string;
  nepalLaunchYear: number;
  currentPriceNpr: number;
  sampleData: boolean;
  imageHint?: string;
  imageUrl?: string;
  lineageName?: string;
  specs: BikeSpecs;
  summary: string;
  sources: string[];
  priceHistory: PricePoint[];
  journey: JourneyEvent[];
  evolution?: EvolutionEra[];
};
