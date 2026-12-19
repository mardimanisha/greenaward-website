import { Suspense } from "react";

import { ContentRoute, contentMetadata } from "@/components/content/content-route";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { getSectionSlugs } from "@/lib/content";

export function generateStaticParams() {
  return getSectionSlugs("seagoing").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/seagoing/[slug]">) {
  const { slug } = await params;
  return contentMetadata(`/seagoing/${slug}`);
}

export default function Page({ params }: PageProps<"/[lang]/seagoing/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ContentRoute path={`/seagoing/${slug}`} />)}</Suspense>;
}
