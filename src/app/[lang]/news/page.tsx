import { Suspense } from "react";

import { NewsCard } from "@/components/news/news-card";
import { NewsExplorer } from "@/components/news/news-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getAllArticles } from "@/lib/content";

const SUMMARY = "News, press releases, insights and case studies from Green Award and the industry, on one page.";

export async function generateMetadata() {
  const t = await getTranslator();
  return pageMetadata({ path: "/news", title: t("News & Media"), description: t(SUMMARY) });
}

/** One News & Media page with type and sector filters (feedback 2.1). */
export default async function NewsPage() {
  const [articles, t] = await Promise.all([getAllArticles(), getTranslator()]);
  return (
    <>
      <PageHero
        eyebrow={t("News & Media")}
        title={t("News & Media")}
        summary={t(SUMMARY)}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: t("News & Media"), href: "/news" },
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
