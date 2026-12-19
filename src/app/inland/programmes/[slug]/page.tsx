import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProgrammeCards } from "@/components/content/blocks";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { ContentPageTemplate } from "@/components/content/content-page-template";
import { getProgramme, getProgrammes } from "@/lib/content";

export function generateStaticParams() {
  return getProgrammes().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/inland/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);
  return programme ? { title: programme.name, description: programme.summary, alternates: { canonical: `/inland/programmes/${slug}` } } : {};
}

/** Reusable Inland programme template (feedback 2.1): every programme gets the same layout. */
function ProgrammeView({ slug }: { slug: string }) {
  const programme = getProgramme(slug);
  if (!programme) notFound();

  return (
    <ContentPageTemplate
      eyebrow="Inland · Certification programme"
      title={programme.name}
      summary={programme.summary}
      heroImage={programme.image}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Inland", href: "/inland" },
        { label: "Certification Programmes", href: "/inland#programmes" },
        { label: programme.name, href: `/inland/programmes/${slug}` },
      ]}
      before={<ProgrammeCards programmes={getProgrammes()} activeSlug={slug} />}
      blocks={programme.blocks}
    />
  );
}

export default function Page({ params }: PageProps<"/inland/programmes/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ProgrammeView slug={slug} />)}</Suspense>;
}
