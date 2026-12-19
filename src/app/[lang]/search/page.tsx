import { Suspense } from "react";

import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { localizePath, type Locale } from "@/i18n/config";
import { Link } from "@/i18n/link";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale, getTranslator } from "@/i18n/server";
import type { Translate } from "@/i18n/translator";
import { search } from "@/lib/search";

export async function generateMetadata() {
  const t = await getTranslator();
  return pageMetadata({ path: "/search", title: t("Search"), noindex: true });
}

export default async function SearchPage({ searchParams }: PageProps<"/[lang]/search">) {
  const [locale, t] = await Promise.all([getLocale(), getTranslator()]);
  return (
    <>
      <PageHero
        eyebrow={t("Search")}
        title={t("Search the website")}
        summary={t("Pages, programmes, news and incentive providers.")}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: t("Search"), href: "/search" },
        ]}
      />
      <Container className="max-w-3xl py-10 md:py-14">
        <Suspense fallback={<SearchForm locale={locale} t={t} />}>
          <SearchResults searchParams={searchParams} locale={locale} t={t} />
        </Suspense>
      </Container>
    </>
  );
}

function SearchForm({ query = "", locale, t }: { query?: string; locale: Locale; t: Translate }) {
  return (
    <form action={localizePath("/search", locale)} role="search" className="flex gap-2">
      <label htmlFor="search-page-q" className="sr-only">
        {t("Search")}
      </label>
      <Input id="search-page-q" name="q" type="search" defaultValue={query} placeholder={t("e.g. tariffs, GHG label, Yokohama")} className="h-11" />
      <Button type="submit" variant="ocean" size="xl" className="h-11">
        {t("Search")}
      </Button>
    </form>
  );
}

/** Reads the query at request time, inside Suspense, so the page shell stays static. */
async function SearchResults({ searchParams, locale, t }: { searchParams: PageProps<"/[lang]/search">["searchParams"]; locale: Locale; t: Translate }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const results = await search(query);

  return (
    <>
      <SearchForm query={query} locale={locale} t={t} />
      {query && (
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {t(results.length === 1 ? "{count} result for “{query}”" : "{count} results for “{query}”", { count: results.length, query })}
        </p>
      )}
      <ul className="mt-4 divide-y divide-border">
        {results.map((result) => (
          <li key={`${result.kind}-${result.href}-${result.title}`} className="py-5">
            <Badge variant="outline">{t(result.kind)}</Badge>
            <Link href={result.href} className="mt-2 block text-lg font-bold text-navy hover:text-ocean">
              {result.title}
            </Link>
            <p className="mt-1 text-muted-foreground">{result.excerpt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
