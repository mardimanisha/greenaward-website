import { Audiences } from "@/components/home/audiences";
import { CtaBand } from "@/components/home/cta-band";
import { Featured } from "@/components/home/featured";
import { Hero } from "@/components/home/hero";
import { Mission } from "@/components/home/mission";
import { Network } from "@/components/home/network";
import { LatestNews } from "@/components/home/latest-news";
import { Programmes } from "@/components/home/programmes";
import { QuickAccess } from "@/components/home/quick-access";
import { pageMetadata } from "@/i18n/metadata";
import { getAllArticles, getHomeContent, getNavigation } from "@/lib/content";

export function generateMetadata() {
  return pageMetadata({ path: "/" });
}

/**
 * The homepage.
 * The page only composes sections; copy lives in content/home.ts.
 */
export default async function HomePage() {
  const [home, { applyLinks, quickAccess }, articles] = await Promise.all([getHomeContent(), getNavigation(), getAllArticles()]);
  // Stories already shown under Featured are not repeated under News.
  const featured = new Set(home.featured.items.map((item) => item.action.href));
  const [lead, ...news] = articles.filter((article) => article.type === "news" && !featured.has(`/news/${article.slug}`));
  const insightArticles = articles.filter((article) => article.type === "insight").slice(0, 3);

  return (
    <>
      <Hero {...home.hero} />
      <QuickAccess items={quickAccess} />
      <Programmes {...home.programmes} />
      <Mission {...home.mission} />
      <Audiences {...home.audiences} />
      <Featured {...home.featured} />
      <Network {...home.network} />
      <LatestNews {...home.news} lead={lead} latest={news.slice(0, 4)} insightArticles={insightArticles} />
      <CtaBand {...home.cta} actions={applyLinks} />
    </>
  );
}
