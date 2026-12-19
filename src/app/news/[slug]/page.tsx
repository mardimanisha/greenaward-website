import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { NewsCard } from "@/components/news/news-card";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { newsTypeLabels, sectorLabels } from "@/content/news";
import { getAllArticles, getArticle, getRelatedArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getAllArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { type: "article", publishedTime: article.date, images: [{ url: article.image.src }] },
    alternates: { canonical: `/news/${slug}` },
  };
}

function ArticleView({ slug }: { slug: string }) {
  const article = getArticle(slug);
  if (!article) notFound();
  const related = getRelatedArticles(article);

  return (
    <>
      <PageHero
        eyebrow={`${article.topic} · ${formatDate(article.date)}`}
        title={article.title}
        summary={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Media", href: "/news" },
          { label: article.title, href: `/news/${slug}` },
        ]}
      />
      <Container className="py-12 md:py-16">
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-sky text-navy">{newsTypeLabels[article.type]}</Badge>
            {article.sectors.map((sector) => (
              <Badge key={sector} variant="outline" className="border-lime/40 bg-lime-soft text-[#5b6512]">
                {sectorLabels[sector]}
              </Badge>
            ))}
          </div>
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl bg-foam">
            <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className={article.type === "insight" ? "object-contain p-6" : "object-cover"} />
          </div>
          <div className="mt-8 space-y-5 text-[17px] leading-[1.8] text-foreground/90">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
        {related.length > 0 && (
          <section className="mt-16" aria-label="Related news">
            <h2 className="mb-6 text-2xl font-bold">Related</h2>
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

export default function Page({ params }: PageProps<"/news/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ArticleView slug={slug} />)}</Suspense>;
}
