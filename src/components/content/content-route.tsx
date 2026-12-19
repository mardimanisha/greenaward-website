import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContentPageTemplate } from "@/components/content/content-page-template";
import { mainNav } from "@/content/navigation";
import { getPage } from "@/lib/content";
import type { ContentPage, Link } from "@/types/content";

export function breadcrumbsFor(page: Pick<ContentPage, "path" | "section" | "title">): Link[] {
  const section = mainNav.find((item) => item.id === page.section);
  const crumbs: Link[] = [{ label: "Home", href: "/" }];
  if (section) crumbs.push({ label: section.label, href: section.href });
  if (!section || section.href !== page.path) crumbs.push({ label: page.title, href: page.path });
  return crumbs;
}

/** Server component used by every section route to render a page from the content registry. */
export function ContentRoute({ path }: { path: string }) {
  const page = getPage(path);
  if (!page) notFound();
  return (
    <ContentPageTemplate
      eyebrow={page.eyebrow}
      title={page.title}
      summary={page.summary}
      heroImage={page.heroImage}
      breadcrumbs={breadcrumbsFor(page)}
      blocks={page.blocks}
    />
  );
}

export function contentMetadata(path: string): Metadata {
  const page = getPage(path);
  if (!page) return {};
  return {
    title: page.title,
    description: page.summary,
    openGraph: page.heroImage ? { images: [{ url: page.heroImage.src }] } : undefined,
    alternates: { canonical: path },
  };
}
