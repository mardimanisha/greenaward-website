import "server-only";

import { articles } from "@/content/news";
import { documents } from "@/content/documents";
import { pages } from "@/content/pages";
import { programmes } from "@/content/programmes";
import { providers } from "@/content/providers";
import { filterNews, sortByDateDesc, type NewsFilter } from "@/lib/news";
import type { ContentPage, DocumentRef, NewsArticle, Programme, Provider, Sector } from "@/types/content";

/**
 * Data-access layer. Pages and components read content only through these functions,
 * so swapping the static modules for a headless CMS later changes this file and nothing else.
 */

export function getPage(path: string): ContentPage | undefined {
  return pages.find((page) => page.path === path);
}

/** Child slugs of a section, e.g. "seagoing" → ["certification-process", …], for generateStaticParams. */
export function getSectionSlugs(section: ContentPage["section"]): string[] {
  const prefix = `/${section}/`;
  return pages
    .filter((page) => page.section === section && page.path.startsWith(prefix))
    .map((page) => page.path.slice(prefix.length))
    .filter((slug) => !slug.includes("/"));
}

export function getAllPages(): ContentPage[] {
  return pages;
}

export function getProgrammes(): Programme[] {
  return programmes;
}

export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((programme) => programme.slug === slug);
}

export function getDocuments(filter: { sector: Exclude<Sector, "general">; programme?: string }): DocumentRef[] {
  return documents.filter(
    (doc) => doc.sector === filter.sector && (filter.programme === undefined || doc.programme === filter.programme),
  );
}

export function getArticles(filter: NewsFilter = {}): NewsArticle[] {
  return filterNews(articles, filter);
}

export function getAllArticles(): NewsArticle[] {
  return sortByDateDesc(articles);
}

export function getArticle(slug: string): NewsArticle | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: NewsArticle, limit = 3): NewsArticle[] {
  return sortByDateDesc(articles)
    .filter((other) => other.slug !== article.slug && other.sectors.some((s) => article.sectors.includes(s)))
    .slice(0, limit);
}

export function getProviders(sector?: Exclude<Sector, "general">): Provider[] {
  return sector ? providers.filter((p) => p.sectors.includes(sector)) : providers;
}
