import { Audiences } from "@/components/home/audiences";
import { CtaBand } from "@/components/home/cta-band";
import { Hero } from "@/components/home/hero";
import { Mission } from "@/components/home/mission";
import { Network } from "@/components/home/network";
import { LatestNews } from "@/components/home/latest-news";
import { Programmes } from "@/components/home/programmes";
import { QuickAccess } from "@/components/home/quick-access";
import { pageMetadata } from "@/i18n/metadata";
import { getArticles, getHomeContent, getNavigation } from "@/lib/content";

export function generateMetadata() {
  return pageMetadata({ path: "/" });
}

/**
 * Homepage from the final design: 8 sections instead of 14.
 * The page only composes sections; copy lives in content/home.ts.
 */
export default async function HomePage() {
  const [home, { applyLinks, quickAccess }, news] = await Promise.all([getHomeContent(), getNavigation(), getArticles({ type: "news" })]);
  const lead = news.find((article) => article.featured) ?? news[0];
  const latest = news.filter((article) => article.slug !== lead.slug).slice(0, 4);

  return (
    <>
      <Hero {...home.hero} />
      <QuickAccess items={quickAccess} />
      <Programmes {...home.programmes} />
      <Mission {...home.mission} />
      <Audiences {...home.audiences} />
      <Network {...home.network} />
      <LatestNews {...home.news} lead={lead} latest={latest} />
      <CtaBand {...home.cta} actions={applyLinks} />
    </>
  );
}
