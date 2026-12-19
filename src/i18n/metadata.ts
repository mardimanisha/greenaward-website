import type { Metadata } from "next";

import { defaultLocale, localeTags, localizePath, locales } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

interface PageMetadataInput {
  /** The English path, e.g. "/seagoing" */
  path: string;
  title?: string;
  description?: string;
  image?: string;
  noindex?: boolean;
}

/** Page metadata with the canonical URL and hreflang alternates for every language. */
export async function pageMetadata({ path, title, description, image, noindex }: PageMetadataInput): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title,
    description,
    alternates: {
      canonical: localizePath(path, locale),
      languages: { ...Object.fromEntries(locales.map((l) => [localeTags[l], localizePath(path, l)])), "x-default": localizePath(path, defaultLocale) },
    },
    openGraph: { locale: localeTags[locale].replace("-", "_"), ...(image ? { images: [{ url: image }] } : {}) },
    robots: noindex ? { index: false } : undefined,
  };
}
