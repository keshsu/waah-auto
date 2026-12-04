export type ResearchResult = {
  id: string;
  name: string;
  type: string;
  url: string;
  finalUrl?: string;
  ok: boolean;
  error?: string;
  title?: string;
  description?: string;
  headingCount?: number;
  linkCount?: number;
  priceMentionCount?: number;
  topHeadings?: { tag: string; text: string }[];
  topLinks?: { text: string; href: string }[];
  priceMentions?: string[];
  rawFile?: string;
};

export type ResearchLatest = {
  scrapedAt: string;
  pipeline: string[];
  sourcesAttempted: number;
  sourcesOk: number;
  results: ResearchResult[];
};
