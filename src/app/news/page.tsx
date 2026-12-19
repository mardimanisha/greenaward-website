import type { Metadata } from "next";
import { Suspense } from "react";

import { NewsCard } from "@/components/news/news-card";
import { NewsExplorer } from "@/components/news/news-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "News & Media",
  description: "News, press releases, insights and case studies from Green Award and the industry.",
  alternates: { canonical: "/news" },
};

/** One News & Media page with type and sector filters (feedback 2.1). */
export default function NewsPage() {
  const articles = getAllArticles();
  return (
    <>
      <PageHero
        eyebrow="News & Media"
        title="News & Media"
        summary="News, press releases, insights and case studies from Green Award and the industry, on one page."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Media", href: "/news" },
        ]}
      />
      <Container className="py-10 md:py-14">
        {/* The unfiltered grid is the static shell; filters apply once the URL is known. */}
        <Suspense
          fallback={
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <li key={article.slug} className="flex">
                  <NewsCard article={article} className="w-full" />
                </li>
              ))}
            </ul>
          }
        >
          <NewsExplorer articles={articles} />
        </Suspense>
      </Container>
    </>
  );
}
