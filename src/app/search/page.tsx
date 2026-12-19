import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { search } from "@/lib/search";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <>
      <PageHero
        eyebrow="Search"
        title="Search the website"
        summary="Pages, programmes, news and incentive providers."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Search", href: "/search" },
        ]}
      />
      <Container className="max-w-3xl py-10 md:py-14">
        <Suspense fallback={<SearchForm />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

function SearchForm({ query = "" }: { query?: string }) {
  return (
    <form action="/search" role="search" className="flex gap-2">
      <label htmlFor="search-page-q" className="sr-only">
        Search
      </label>
      <Input id="search-page-q" name="q" type="search" defaultValue={query} placeholder="e.g. tariffs, GHG label, Yokohama" className="h-11" />
      <Button type="submit" variant="ocean" size="xl" className="h-11">
        Search
      </Button>
    </form>
  );
}

/** Reads the query at request time, inside Suspense, so the page shell stays static. */
async function SearchResults({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const results = search(query);

  return (
    <>
      <SearchForm query={query} />
      {query && (
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "result" : "results"} for “{query}”
        </p>
      )}
      <ul className="mt-4 divide-y divide-border">
        {results.map((result) => (
          <li key={`${result.kind}-${result.href}-${result.title}`} className="py-5">
            <Badge variant="outline">{result.kind}</Badge>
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
