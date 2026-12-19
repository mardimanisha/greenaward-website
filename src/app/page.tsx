import { Audiences } from "@/components/home/audiences";
import { CtaBand } from "@/components/home/cta-band";
import { Hero } from "@/components/home/hero";
import { Mission } from "@/components/home/mission";
import { Network } from "@/components/home/network";
import { NewsInsights } from "@/components/home/news-insights";
import { Programmes } from "@/components/home/programmes";
import { QuickAccess } from "@/components/home/quick-access";
import { homeContent } from "@/content/home";
import { applyLinks, quickAccess } from "@/content/navigation";
import { getAllArticles, getArticles } from "@/lib/content";

/**
 * Homepage from the final design: 8 sections instead of 14.
 * The page only composes sections; copy lives in content/home.ts.
 */
export default function HomePage() {
  const articles = getAllArticles().filter((article) => article.type !== "insight");
  const lead = articles.find((article) => article.featured) ?? articles[0];
  const latest = articles.filter((article) => article.slug !== lead.slug).slice(0, 4);
  const insights = getArticles({ type: "insight" }).slice(0, 2);

  return (
    <>
      <Hero {...homeContent.hero} />
      <QuickAccess items={quickAccess} />
      <Programmes {...homeContent.programmes} />
      <Mission {...homeContent.mission} />
      <Audiences {...homeContent.audiences} />
      <Network {...homeContent.network} />
      <NewsInsights {...homeContent.news} lead={lead} latest={latest} insights={insights} />
      <CtaBand {...homeContent.cta} actions={applyLinks} />
    </>
  );
}
