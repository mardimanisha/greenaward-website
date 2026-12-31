import "server-only";

import { boards } from "@/content/boards";
import { certifiedShips, certifiedUpdated } from "@/content/certified";
import { directory } from "@/content/directory";
import { contactForm, forms } from "@/content/forms";
import { homeContent } from "@/content/home";
import { applyLinks, footerColumns, legalLinks, loginLinks, mainNav, quickAccess, simpleNav } from "@/content/navigation";
import { articles } from "@/content/news";
import { fullArticles } from "@/content/news-full";
import { organisationTexts } from "@/content/organisation";
import { pages } from "@/content/pages";
import { programmes } from "@/content/programmes";
import { vacancyFrame } from "@/content/vacancies";
import { fullVacancies } from "@/content/vacancies-full";
import { areaOf, headquarters, mapAreas } from "@/content/providers";
import { defaultLocale, localeTags, type Locale } from "@/i18n/config";
import { getLocale, localize } from "@/i18n/server";
import { filterNews, sortByDateDesc, type NewsFilter } from "@/lib/news";
import type { ApplicationForm, Block, CertificateHolder, ContentPage, MapArea, NewsArticle, Programme, Provider, Sector } from "@/types/content";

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
  const page = (await localized("pages", pages)).find((page) => page.path === path);
  return page && withOrganisationTexts(await withFullVacancy(page));
}

/** Fills in Green Award's own texts, in the visitor's language if they published it, else in English. */
async function withOrganisationTexts(page: ContentPage): Promise<ContentPage> {
  const locale = await getLocale();
  const blocks = page.blocks.flatMap((block): Block[] => {
    if (block.type !== "organisation-text") return [block];
    const texts = organisationTexts[block.source];
    const lang = texts?.[locale] ? locale : defaultLocale;
    const parts = texts?.[lang] ?? [];
    if (block.heading && parts.length) return [{ type: "html", id: block.id, heading: block.heading, html: parts.map(({ heading, html }) => `<h3>${heading}</h3>${html}`).join(""), lang }];
    return parts.map(({ heading, html }, index) => ({ type: "html", id: index ? `${block.id}-${index + 1}` : block.id, heading, html, lang }));
  });
  return { ...page, blocks };
}

/** Puts the job description on a vacancy page, in the visitor's language if Green Award published it, else in English. */
async function withFullVacancy(page: ContentPage): Promise<ContentPage> {
  const texts = fullVacancies[page.path.replace("/organisation/careers/", "")];
  const locale = await getLocale();
  const found = texts?.[locale] ? locale : defaultLocale;
  const sections = texts?.[found];
  const frame = vacancyFrame[found];
  if (!sections || !frame) return page;
  const text = sections.map(({ heading, html }, index): Block => ({
    type: "html",
    id: `part-${index + 1}`,
    heading,
    html: index === 0 ? `<blockquote>${frame.slogan}</blockquote>${html}` : html,
    lang: found,
  }));
  const apply = page.blocks.map((block) => (block.type === "cta" ? { ...block, title: frame.interested, description: frame.send } : block));
  return { ...page, blocks: [...text, ...apply] };
}

/** Child slugs of a section, or of a page in it, e.g. "seagoing" → ["certification-process", …], for generateStaticParams. Same in every language. */
export function getSectionSlugs(section: ContentPage["section"], parent?: string): string[] {
  const prefix = parent ? `/${section}/${parent}/` : `/${section}/`;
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

/** The complete article as HTML, in the visitor's language or else in English. */
export async function getFullArticle(slug: string): Promise<{ html: string; locale: Locale } | undefined> {
  const texts = fullArticles[slug];
  const locale = await getLocale();
  const found = texts?.[locale] ? locale : defaultLocale;
  const html = texts?.[found];
  return html ? { html, locale: found } : undefined;
}

export async function getRelatedArticles(article: NewsArticle, limit = 3): Promise<NewsArticle[]> {
  return (await getAllArticles())
    .filter((other) => other.slug !== article.slug && other.sectors.some((s) => article.sectors.includes(s)))
    .slice(0, limit);
}

/** The governing boards, in Green Award's own English words in every language. */
export function getBoards() {
  return boards;
}

export function getMapAreas(): Promise<{ areas: MapArea[]; office: MapArea }> {
  return localized("map-areas", { areas: mapAreas, office: headquarters });
}

/**
 * What the certified ships page needs besides the list itself, which the browser loads separately:
 * the date of the lists, and the ship types and labels in the visitor's language.
 */
export async function getCertifiedInfo(): Promise<{ names: Record<string, string>; updated: string }> {
  const words = [...new Set(certifiedShips.flatMap((ship) => [ship.type, ...(ship.labels ?? [])]))];
  const translated = await localized("certified", words);
  return { names: Object.fromEntries(words.map((word, index) => [word, translated[index]])), updated: certifiedUpdated };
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

const providerLists = new Map<Locale, Provider[]>();

/** All incentive providers, with the benefits in the visitor's language if Green Award published them, else in English. */
export async function getProviders(sector?: Exclude<Sector, "general">): Promise<Provider[]> {
  const locale = await getLocale();
  let all = providerLists.get(locale);
  if (!all) {
    const countryNames = new Intl.DisplayNames(localeTags[locale], { type: "region" });
    all = directory.providers.map(({ position, country, benefits, ...provider }) => ({
      ...provider,
      country: country && countryNames.of(country),
      area: areaOf({ country, position }),
      benefits: provider.sectors.map((name) => {
        const lang = benefits[name]?.[locale] ? locale : defaultLocale;
        return { sector: name, lang, items: benefits[name]?.[lang] ?? [] };
      }),
    }));
    providerLists.set(locale, all);
  }
  return sector ? all.filter((provider) => provider.sectors.includes(sector)) : all;
}

/** The companies with a certificate for seagoing ships. */
export function getCertificateHolders(): CertificateHolder[] {
  return directory.holders.map((holder) => ({ ...holder, ships: certifiedShips.filter((ship) => ship.sector === "seagoing" && ship.holder === holder.name).length }));
}
