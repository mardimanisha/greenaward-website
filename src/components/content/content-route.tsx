import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContentPageTemplate } from "@/components/content/content-page-template";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getNavigation, getPage } from "@/lib/content";
import type { ContentPage, Link } from "@/types/content";

/** Home › Section › Page, in the current language. */
export async function breadcrumbsFor(page: Pick<ContentPage, "path" | "section" | "title">): Promise<Link[]> {
  const [{ mainNav }, t] = await Promise.all([getNavigation(), getTranslator()]);
  const section = mainNav.find((item) => item.id === page.section);
  const crumbs: Link[] = [{ label: t("Home"), href: "/" }];
  if (section) crumbs.push({ label: section.label, href: section.href });
  // A page below another one, e.g. a vacancy below Careers.
  const parent = await getPage(page.path.slice(0, page.path.lastIndexOf("/")));
  if (parent && parent.path !== section?.href) crumbs.push({ label: parent.title, href: parent.path });
  if (!section || section.href !== page.path) crumbs.push({ label: page.title, href: page.path });
  return crumbs;
}

/** Server component used by every section route to render a page from the content registry. */
export async function ContentRoute({ path }: { path: string }) {
  const page = await getPage(path);
  if (!page) notFound();
  return (
    <ContentPageTemplate
      eyebrow={page.eyebrow}
      title={page.title}
      summary={page.summary}
      heroImage={page.heroImage}
      breadcrumbs={await breadcrumbsFor(page)}
      blocks={page.blocks}
    />
  );
}

export async function contentMetadata(path: string): Promise<Metadata> {
  const page = await getPage(path);
  if (!page) return {};
  return pageMetadata({ path, title: page.title, description: page.summary, image: page.heroImage?.src });
}
