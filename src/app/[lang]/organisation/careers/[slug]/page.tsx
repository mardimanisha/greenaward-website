import { Suspense } from "react";

import { ContentRoute, contentMetadata } from "@/components/content/content-route";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { getSectionSlugs } from "@/lib/content";

/** One page per vacancy; the texts are in content/vacancies.ts. */
export function generateStaticParams() {
  return getSectionSlugs("organisation", "careers").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/organisation/careers/[slug]">) {
  const { slug } = await params;
  return contentMetadata(`/organisation/careers/${slug}`);
}

export default function Page({ params }: PageProps<"/[lang]/organisation/careers/[slug]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ slug }) => <ContentRoute path={`/organisation/careers/${slug}`} />)}</Suspense>;
}
