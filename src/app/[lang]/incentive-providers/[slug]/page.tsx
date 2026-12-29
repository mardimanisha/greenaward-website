import { Suspense } from "react";

import { ContentRoute, contentMetadata } from "@/components/content/content-route";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { getSectionSlugs } from "@/lib/content";

export function generateStaticParams() {
  return getSectionSlugs("incentive-providers").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/incentive-providers/[slug]">) {
  const { slug } = await params;
  return contentMetadata(`/incentive-providers/${slug}`);
}

export default function Page({ params }: PageProps<"/[lang]/incentive-providers/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ContentRoute path={`/incentive-providers/${slug}`} />)}</Suspense>;
}
