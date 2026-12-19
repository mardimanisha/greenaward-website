import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { localeTags, localizePath, locales } from "@/i18n/config";
import { getAllPaths } from "@/lib/routes";

/** One entry per page and language, each listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, siteConfig.url).toString();
  return getAllPaths()
    .filter((path) => path !== "/search")
    .flatMap((path) => {
      const languages = Object.fromEntries(locales.map((locale) => [localeTags[locale], absolute(localizePath(path, locale))]));
      return locales.map((locale) => ({ url: absolute(localizePath(path, locale)), alternates: { languages } }));
    });
}
