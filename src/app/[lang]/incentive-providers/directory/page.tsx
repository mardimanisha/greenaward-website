import { WorldMapBase } from "@/components/map/world-map-base";
import { translatedLegend } from "@/components/map/network-map";
import { ProviderExplorer } from "@/components/providers/provider-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getNavigation, getProviders } from "@/lib/content";
import { getNetworkPoints } from "@/lib/geo/network";

const TITLE = "Incentive Provider Directory";
const SUMMARY = "Ports, companies and organisations that reward Green Award certified ships, for Seagoing and Inland.";

export async function generateMetadata() {
  const t = await getTranslator();
  return pageMetadata({ path: "/incentive-providers/directory", title: t(TITLE), description: t(SUMMARY) });
}

export default async function DirectoryPage() {
  const [providers, points, { mainNav }, t] = await Promise.all([getProviders(), getNetworkPoints(), getNavigation(), getTranslator()]);
  const section = mainNav.find((item) => item.id === "incentive-providers");
  return (
    <>
      <PageHero
        eyebrow={section?.label ?? t("Incentive Providers")}
        title={t(TITLE)}
        summary={t(SUMMARY)}
        image={{ src: "/images/port-aerial.jpg", alt: "" }}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: section?.label ?? t("Incentive Providers"), href: "/incentive-providers" },
          { label: t("Directory"), href: "/incentive-providers/directory" },
        ]}
      />
      <Container className="py-10 md:py-14">
        <ProviderExplorer
          providers={providers}
          points={points}
          legend={translatedLegend(t)}
          mapLabel={t("Map of Green Award network locations")}
          baseMap={<WorldMapBase className="block h-auto w-full" />}
        />
      </Container>
    </>
  );
}
