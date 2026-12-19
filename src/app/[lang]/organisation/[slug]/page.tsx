import { Suspense } from "react";

import { ContentRoute, contentMetadata } from "@/components/content/content-route";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { getSectionSlugs } from "@/lib/content";

export function generateStaticParams() {
  return getSectionSlugs("organisation").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/organisation/[slug]">) {
  const { slug } = await params;
  return contentMetadata(`/organisation/${slug}`);
}

export default function Page({ params }: PageProps<"/[lang]/organisation/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ContentRoute path={`/organisation/${slug}`} />)}</Suspense>;
}
