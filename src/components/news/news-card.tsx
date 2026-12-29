"use client";

import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { newsTypeLabels, sectorLabels } from "@/content/news";
import { useI18n } from "@/i18n/client";
import { Link } from "@/i18n/link";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { NewsArticle } from "@/types/content";

type Variant = "card" | "feature" | "compact" | "insight";

/** One article teaser in four layouts; all share the same tags and date format. */
export function NewsCard({ article, variant = "card", className }: { article: NewsArticle; variant?: Variant; className?: string }) {
  const { locale, t } = useI18n();
  const href = `/news/${article.slug}`;
  const meta = (
    <p className="text-[12.5px] font-semibold tracking-wide text-ocean uppercase">
      {article.topic}
      <span className="font-medium text-muted-foreground normal-case"> · {formatDate(article.date, locale, variant === "feature" ? "long" : "short")}</span>
    </p>
  );

  if (variant === "insight") {
    return (
      <Link href={href} className={cn("group grid grid-cols-[110px_1fr] overflow-hidden rounded-2xl bg-navy text-white sm:grid-cols-[150px_1fr]", className)}>
        <div className="relative bg-white">
          <Image src={article.image.src} alt={article.image.alt} fill sizes="150px" className="object-contain p-2" />
        </div>
        <div className="p-6">
          <p className="text-[11.5px] font-bold tracking-[0.12em] text-lime-bright uppercase">
            {t(newsTypeLabels[article.type])} · {article.sectors.map((s) => t(sectorLabels[s])).join(" · ")}
          </p>
          <h3 className="mt-1.5 text-lg leading-snug font-bold text-white group-hover:underline">{article.title}</h3>
        </div>
      </Link>
    );
  }

  if (variant === "feature") {
    return (
      <Link href={href} className={cn("group block", className)}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
        <div className="mt-4">{meta}</div>
        <h3 className="mt-1.5 text-2xl leading-snug font-bold group-hover:text-ocean">{article.title}</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{article.excerpt}</p>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={href} className={cn("group block", className)}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 1024px) 260px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        </div>
        <div className="mt-3">{meta}</div>
        <h3 className="mt-1 text-[15.5px] leading-snug font-bold group-hover:text-ocean">{article.title}</h3>
      </Link>
    );
  }

  return (
    <Link href={href} className={cn("group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-soft", className)}>
      <div className="relative aspect-[16/10]">
        <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className={article.image.fit === "contain" ? "object-contain p-3" : "object-cover"} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          <Badge className="bg-sky text-navy">{t(newsTypeLabels[article.type])}</Badge>
          {article.sectors.map((sector) => (
            <Badge key={sector} variant="outline" className="border-lime/40 bg-lime-soft text-[#5b6512]">
              {t(sectorLabels[sector])}
            </Badge>
          ))}
        </div>
        <h3 className="mt-3 text-[17px] leading-snug font-bold group-hover:text-ocean">{article.title}</h3>
        <p className="mt-auto pt-3 text-sm text-muted-foreground">{formatDate(article.date, locale)}</p>
      </div>
    </Link>
  );
}
