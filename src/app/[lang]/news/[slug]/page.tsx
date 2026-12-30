import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { NewsCard } from "@/components/news/news-card";
import { PageHero } from "@/components/shared/page-hero";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { Container } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { newsTypeLabels, sectorLabels } from "@/content/news";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale, getTranslator } from "@/i18n/server";
import { getArticle, getArticleSlugs, getFullArticle, getRelatedArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  const metadata = await pageMetadata({ path: `/news/${slug}`, title: article.title, description: article.excerpt, image: article.image.src });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", publishedTime: article.date } };
}

async function ArticleView({ slug }: { slug: string }) {
  const [article, locale, t] = await Promise.all([getArticle(slug), getLocale(), getTranslator()]);
  if (!article) notFound();
  const [related, full] = await Promise.all([getRelatedArticles(article), getFullArticle(slug)]);

  return (
    <>
      <PageHero
        eyebrow={`${article.topic} · ${formatDate(article.date, locale)}`}
        title={article.title}
        summary={article.excerpt}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: t("News & Media"), href: "/news" },
          { label: article.title, href: `/news/${slug}` },
        ]}
      />
      <Container className="py-12 md:py-16">
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-sky text-navy">{t(newsTypeLabels[article.type])}</Badge>
            {article.sectors.map((sector) => (
              <Badge key={sector} variant="outline" className="border-lime/40 bg-lime-soft text-[#5b6512]">
                {t(sectorLabels[sector])}
              </Badge>
            ))}
          </div>
          {/* Many complete articles open with their own picture and caption. */}
          {!full?.html.startsWith("<figure>") && (
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl bg-foam">
              <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className={article.image.fit === "contain" ? "object-contain p-6" : "object-cover"} />
            </div>
          )}
          {full ? (
            // Safe: the import script (scripts/update-news.mjs) only lets plain text markup through.
            <div lang={full.locale} className="article-text mt-8" dangerouslySetInnerHTML={{ __html: full.html }} />
          ) : (
            <div className="article-text mt-8">
              {article.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Button asChild variant="ocean" size="xl">
                <a href={article.source} target="_blank" rel="noopener">
                  {t("Read the full article on greenaward.org")}
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </a>
              </Button>
            </div>
          )}
        </article>
        {related.length > 0 && (
          <section className="mt-16" aria-label={t("Related news")}>
            <h2 className="mb-6 text-2xl font-bold">{t("Related")}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <NewsCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}

export default function Page({ params }: PageProps<"/[lang]/news/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ArticleView slug={slug} />)}</Suspense>;
}
