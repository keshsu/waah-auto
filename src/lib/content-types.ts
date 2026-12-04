export type ArticleCategory =
  | "news"
  | "upcoming"
  | "ranking"
  | "price-watch";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  publishedAt: string;
  readMinutes: number;
  heroLabel: string;
  seoDescription: string;
  relatedBikeSlugs: string[];
  body: string[];
};

export const CATEGORY_LABEL: Record<ArticleCategory, string> = {
  news: "News",
  upcoming: "Upcoming",
  ranking: "Rankings",
  "price-watch": "Price watch",
};
