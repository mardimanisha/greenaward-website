import Link from "next/link";

import { NewsCard } from "@/components/news/news-card";
import { ActionLink } from "@/components/shared/action-link";
import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { newsTypeLabels, sectorLabels } from "@/content/news";
import { newsTypes, sectors } from "@/lib/news";
import type { Link as LinkType, NewsArticle } from "@/types/content";

interface NewsInsightsProps {
  eyebrow: string;
  title: string;
  action: LinkType;
  lead: NewsArticle;
  latest: NewsArticle[];
  insights: NewsArticle[];
}

const chipClass = "rounded-full border border-border px-4 py-2 text-[13.5px] font-semibold text-navy transition-colors hover:border-navy";

/** Option 3's news layout (lead story + grid) with featured insights; the chips open the filtered News & Media page. */
export function NewsInsights({ eyebrow, title, action, lead, latest, insights }: NewsInsightsProps) {
  return (
    <Section aria-label={eyebrow}>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <ActionLink link={action} variant="outline-navy" size="lg" className="h-11 px-4" />
        </div>

        <nav aria-label="Browse news by type or sector" className="mt-8 flex flex-wrap gap-2">
          <Link href="/news" className={`${chipClass} border-navy bg-navy text-white`}>
            All
          </Link>
          {newsTypes.map((type) => (
            <Link key={type} href={`/news?type=${type}`} className={chipClass}>
              {newsTypeLabels[type]}
            </Link>
          ))}
          <span className="px-1 py-2 text-border" aria-hidden="true">
            |
          </span>
          {sectors.map((sector) => (
            <Link key={sector} href={`/news?sector=${sector}`} className={chipClass}>
              {sectorLabels[sector]}
            </Link>
          ))}
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <NewsCard article={lead} variant="feature" />
          <div className="grid grid-cols-2 gap-x-5 gap-y-7">
            {latest.map((article) => (
              <NewsCard key={article.slug} article={article} variant="compact" />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {insights.map((article) => (
            <NewsCard key={article.slug} article={article} variant="insight" />
          ))}
        </div>
      </Container>
    </Section>
  );
}
