import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProgrammeCards } from "@/components/content/blocks";
import { ContentPageTemplate } from "@/components/content/content-page-template";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getNavigation, getProgramme, getProgrammeSlugs, getProgrammes } from "@/lib/content";

export function generateStaticParams() {
  return getProgrammeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/inland/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const programme = await getProgramme(slug);
  return programme ? pageMetadata({ path: `/inland/programmes/${slug}`, title: programme.name, description: programme.summary, image: programme.image.src }) : {};
}

/** Reusable Inland programme template (feedback 2.1): every programme gets the same layout. */
async function ProgrammeView({ slug }: { slug: string }) {
  const [programme, programmes, { mainNav }, t] = await Promise.all([getProgramme(slug), getProgrammes(), getNavigation(), getTranslator()]);
  if (!programme) notFound();
  const inland = mainNav.find((section) => section.id === "inland");

  return (
    <ContentPageTemplate
      eyebrow={t("Inland · Certification programme")}
      title={programme.name}
      summary={programme.summary}
      heroImage={programme.image}
      breadcrumbs={[
        { label: t("Home"), href: "/" },
        { label: inland?.label ?? "Inland", href: "/inland" },
        { label: t("Certification Programmes"), href: "/inland#programmes" },
        { label: programme.name, href: `/inland/programmes/${slug}` },
      ]}
      before={<ProgrammeCards programmes={programmes} activeSlug={slug} />}
      blocks={programme.blocks}
    />
  );
}

export default function Page({ params }: PageProps<"/[lang]/inland/programmes/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ProgrammeView slug={slug} />)}</Suspense>;
}
