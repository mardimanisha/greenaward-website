import { Suspense } from "react";

import { CertifiedExplorer } from "@/components/certified/certified-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getCertifiedShips } from "@/lib/content";

const TITLE = "Certified ships & vessels";
const SUMMARY = "Find Green Award certified seagoing ships and inland vessels.";

export async function generateMetadata() {
  const t = await getTranslator();
  return pageMetadata({ path: "/certified-ships", title: t(TITLE), description: t(SUMMARY) });
}

export default async function CertifiedShipsPage() {
  const [ships, t] = await Promise.all([getCertifiedShips(), getTranslator()]);
  return (
    <>
      <PageHero
        eyebrow={`${t("Seagoing")} · ${t("Inland")}`}
        title={t(TITLE)}
        summary={t(SUMMARY)}
        image={{ src: "/images/hero-tanker.jpg", alt: "" }}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: t(TITLE), href: "/certified-ships" },
        ]}
      />
      <Container className="py-10 md:py-14">
        <Suspense fallback={<div className="min-h-[640px]" />}>
          <CertifiedExplorer ships={ships} fullLists={siteConfig.certifiedLists} />
        </Suspense>
      </Container>
    </>
  );
}
