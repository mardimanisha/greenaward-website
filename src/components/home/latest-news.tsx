import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Link } from "@/i18n/link";
import { getLocale } from "@/i18n/server";
import { formatDate } from "@/lib/format";
import type { Link as LinkType, NewsArticle } from "@/types/content";

interface LatestNewsProps {
  eyebrow: string;
  title: string;
  action: LinkType;
  lead: NewsArticle;
  latest: NewsArticle[];
}

/**
 * Option 3's "News" section: one lead story on the left and four smaller ones in a
 * 2 × 2 grid beside it, under the site's usual eyebrow and a one-line heading.
 * Filtering by type and sector lives on the News & Media page.
 */
export async function LatestNews({ eyebrow, title, action, lead, latest }: LatestNewsProps) {
  const locale = await getLocale();
  return (
    <Section aria-label={eyebrow}>
      <Container>
        <div className="mb-[clamp(28px,4vw,46px)] flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={eyebrow} title={title} className="max-w-none" />
          <Link
            href={action.href}
            className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-[4px] border border-ocean px-[22px] text-[14.5px] font-medium text-ocean transition-colors hover:bg-ocean hover:text-white focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none"
          >
            {action.label}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <Link href={`/news/${lead.slug}`} className="group flex flex-col gap-2.5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px]">
              <Image
                src={lead.image.src}
                alt={lead.image.alt}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
            <time dateTime={lead.date} className="text-[12.5px] font-medium text-ocean">
              {formatDate(lead.date, locale, "long")}
            </time>
            <h3 className="text-2xl leading-snug font-bold group-hover:text-ocean">{lead.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{lead.excerpt}</p>
          </Link>

          <div className="grid grid-cols-2 content-start gap-5">
            {latest.map((article) => (
              <Link key={article.slug} href={`/news/${article.slug}`} className="group flex flex-col gap-2">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[10px]">
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <time dateTime={article.date} className="text-[12.5px] font-medium text-ocean">
                  {formatDate(article.date, locale, "long")}
                </time>
                <h3 className="text-[15.5px] leading-[1.35] font-medium text-navy group-hover:text-ocean">{article.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
