import type { NewsArticle, NewsType, Sector } from "@/types/content";

/** Pure filtering and sorting for News & Media. Shared by server pages and the client filter UI. */

export interface NewsFilter {
  type?: NewsType | "all";
  sector?: Sector | "all";
  query?: string;
}

export const newsTypes: NewsType[] = ["news", "press-release", "insight", "case-study"];
export const sectors: Sector[] = ["seagoing", "inland", "general"];

export function isNewsType(value: string | null | undefined): value is NewsType {
  return !!value && (newsTypes as string[]).includes(value);
}

export function isSector(value: string | null | undefined): value is Sector {
  return !!value && (sectors as string[]).includes(value);
}

export function sortByDateDesc(articles: NewsArticle[]): NewsArticle[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function filterNews(articles: NewsArticle[], { type = "all", sector = "all", query = "" }: NewsFilter): NewsArticle[] {
  const q = query.trim().toLowerCase();
  return sortByDateDesc(articles).filter(
    (article) =>
      (type === "all" || article.type === type) &&
      (sector === "all" || article.sectors.includes(sector)) &&
      (!q || `${article.title} ${article.excerpt} ${article.topic}`.toLowerCase().includes(q)),
  );
}
