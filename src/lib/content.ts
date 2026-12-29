import "server-only";

import { certifiedShips, certifiedUpdated } from "@/content/certified";
import { documents } from "@/content/documents";
import { contactForm, forms } from "@/content/forms";
import { homeContent } from "@/content/home";
import { applyLinks, footerColumns, legalLinks, loginLinks, mainNav, quickAccess, simpleNav } from "@/content/navigation";
import { articles } from "@/content/news";
import { pages } from "@/content/pages";
import { programmes } from "@/content/programmes";
import { headquarters, mapAreas, providers } from "@/content/providers";
import { getLocale, localize } from "@/i18n/server";
import { filterNews, sortByDateDesc, type NewsFilter } from "@/lib/news";
import type { ApplicationForm, CertifiedShip, ContentPage, DocumentRef, MapArea, NewsArticle, Programme, Provider, Sector } from "@/types/content";

/**
 * Data-access layer. Pages and components read content only through these functions,
 * so swapping the static modules for a headless CMS later changes this file and nothing else.
 *
 * Every function returns content in the language of the current request (from the [lang] route
 * segment). Text without a translation stays in English.
 */

const navigation = { mainNav, simpleNav, applyLinks, loginLinks, quickAccess, footerColumns, legalLinks };

async function localized<T>(key: string, value: T): Promise<T> {
  return localize(key, value, await getLocale());
}

export function getNavigation() {
  return localized("navigation", navigation);
}

export function getHomeContent() {
  return localized("home", homeContent);
}

export async function getPage(path: string): Promise<ContentPage | undefined> {
  return (await localized("pages", pages)).find((page) => page.path === path);
}

/** Child slugs of a section, e.g. "seagoing" → ["certification-process", …], for generateStaticParams. Same in every language. */
export function getSectionSlugs(section: ContentPage["section"]): string[] {
  const prefix = `/${section}/`;
  return pages
    .filter((page) => page.section === section && page.path.startsWith(prefix))
    .map((page) => page.path.slice(prefix.length))
    .filter((slug) => !slug.includes("/"));
}

export function getAllPages(): Promise<ContentPage[]> {
  return localized("pages", pages);
}

export function getProgrammes(): Promise<Programme[]> {
  return localized("programmes", programmes);
}

/** Programme slugs, for generateStaticParams. */
export function getProgrammeSlugs(): string[] {
  return programmes.map((programme) => programme.slug);
}

export async function getProgramme(slug: string): Promise<Programme | undefined> {
  return (await getProgrammes()).find((programme) => programme.slug === slug);
}

export async function getDocuments(filter: { sector: Exclude<Sector, "general">; programme?: string }): Promise<DocumentRef[]> {
  return (await localized("documents", documents)).filter(
    (doc) => doc.sector === filter.sector && (filter.programme === undefined || doc.programme === filter.programme),
  );
}

export async function getArticles(filter: NewsFilter = {}): Promise<NewsArticle[]> {
  return filterNews(await localized("articles", articles), filter);
}

export async function getAllArticles(): Promise<NewsArticle[]> {
  return sortByDateDesc(await localized("articles", articles));
}

/** Article slugs, for generateStaticParams. */
export function getArticleSlugs(): string[] {
  return articles.map((article) => article.slug);
}

export async function getArticle(slug: string): Promise<NewsArticle | undefined> {
  return (await localized("articles", articles)).find((article) => article.slug === slug);
}

export async function getRelatedArticles(article: NewsArticle, limit = 3): Promise<NewsArticle[]> {
  return (await getAllArticles())
    .filter((other) => other.slug !== article.slug && other.sectors.some((s) => article.sectors.includes(s)))
    .slice(0, limit);
}

export function getMapAreas(): Promise<{ areas: MapArea[]; office: MapArea }> {
  return localized("map-areas", { areas: mapAreas, office: headquarters });
}

/** Every certified ship and vessel. Only ship types and labels are translated; names never are. */
export async function getCertifiedShips(): Promise<{ ships: CertifiedShip[]; updated: string }> {
  const words = [...new Set(certifiedShips.flatMap((ship) => [ship.type, ...(ship.labels ?? [])]))];
  const translated = await localized("certified", words);
  const names = new Map(words.map((word, index) => [word, translated[index]]));
  const name = (word: string) => names.get(word) ?? word;
  return {
    ships: certifiedShips.map((ship) => ({ ...ship, type: name(ship.type), ...(ship.labels && { labels: ship.labels.map(name) }) })),
    updated: certifiedUpdated,
  };
}

/** Application form slugs, for generateStaticParams. */
export function getFormSlugs(): string[] {
  return forms.map((form) => form.slug);
}

export async function getForm(slug: string): Promise<ApplicationForm | undefined> {
  return (await localized("forms", forms)).find((form) => form.slug === slug);
}

export function getContactForm(): Promise<ApplicationForm> {
  return localized("contact-form", contactForm);
}

export async function getProviders(sector?: Exclude<Sector, "general">): Promise<Provider[]> {
  const all = await localized("providers", providers);
  return sector ? all.filter((p) => p.sectors.includes(sector)) : all;
}
