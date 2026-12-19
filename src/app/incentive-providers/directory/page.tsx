import type { Metadata } from "next";

import { WorldMapBase } from "@/components/map/world-map-base";
import { ProviderExplorer } from "@/components/providers/provider-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { getProviders } from "@/lib/content";
import { getNetworkPoints } from "@/lib/geo/network";

export const metadata: Metadata = {
  title: "Incentive Provider Directory",
  description: "Ports, companies and organisations that reward Green Award certified ships, for Seagoing and Inland.",
  alternates: { canonical: "/incentive-providers/directory" },
};

export default function DirectoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Incentive Providers"
        title="Incentive Provider Directory"
        summary="Ports, companies and organisations that reward Green Award certified ships, for Seagoing and Inland."
        image={{ src: "/images/port-aerial.jpg", alt: "" }}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Incentive Providers", href: "/incentive-providers" },
          { label: "Directory", href: "/incentive-providers/directory" },
        ]}
      />
      <Container className="py-10 md:py-14">
        <ProviderExplorer providers={getProviders()} points={getNetworkPoints()} baseMap={<WorldMapBase className="block h-auto w-full" />} />
      </Container>
    </>
  );
}
