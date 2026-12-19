import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageHero } from "@/components/shared/page-hero";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { Container } from "@/components/shared/section";
import { legalLinks as legalPaths } from "@/content/navigation";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getNavigation } from "@/lib/content";

const slugOf = (href: string) => href.split("/").pop() ?? "";

export function generateStaticParams() {
  return legalPaths.map((link) => ({ slug: slugOf(link.href) }));
}

async function findLegalLink(slug: string) {
  const { legalLinks } = await getNavigation();
  return legalLinks.find((item) => slugOf(item.href) === slug);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const link = await findLegalLink(slug);
  return link ? pageMetadata({ path: link.href, title: link.label, noindex: true }) : {};
}

async function LegalView({ slug }: { slug: string }) {
  const [link, t] = await Promise.all([findLegalLink(slug), getTranslator()]);
  if (!link) notFound();
  return (
    <>
      <PageHero
        eyebrow={t("Legal")}
        title={link.label}
        summary={t("The legal text is to be supplied by Green Award.")}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: link.label, href: link.href },
        ]}
      />
      <Container className="max-w-3xl py-12">
        <p className="text-muted-foreground">{t("This page will hold the official legal text.")}</p>
      </Container>
    </>
  );
}

export default function Page({ params }: PageProps<"/[lang]/legal/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <LegalView slug={slug} />)}</Suspense>;
}
