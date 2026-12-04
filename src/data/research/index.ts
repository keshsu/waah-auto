import type { ResearchLatest } from "@/lib/research-types";
import latestJson from "./latest.json";

export function getLatestResearch(): ResearchLatest {
  return latestJson as ResearchLatest;
}
