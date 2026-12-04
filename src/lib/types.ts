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
  specs: BikeSpecs;
  summary: string;
  sources: string[];
  priceHistory: PricePoint[];
  journey: JourneyEvent[];
};
