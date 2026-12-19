import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getAllPaths } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return getAllPaths()
    .filter((path) => path !== "/search")
    .map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
