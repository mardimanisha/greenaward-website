import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { legalLinks } from "@/content/navigation";

const slugOf = (href: string) => href.split("/").pop() ?? "";

export function generateStaticParams() {
  return legalLinks.map((link) => ({ slug: slugOf(link.href) }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const link = legalLinks.find((item) => slugOf(item.href) === slug);
  return link ? { title: link.label, robots: { index: false } } : {};
}

function LegalView({ slug }: { slug: string }) {
  const link = legalLinks.find((item) => slugOf(item.href) === slug);
  if (!link) notFound();
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={link.label}
        summary="The legal text is to be supplied by Green Award."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: link.label, href: link.href },
        ]}
      />
      <Container className="max-w-3xl py-12">
        <p className="text-muted-foreground">This page will hold the official {link.label.toLowerCase()} text.</p>
      </Container>
    </>
  );
}

export default function Page({ params }: PageProps<"/legal/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <LegalView slug={slug} />)}</Suspense>;
}
