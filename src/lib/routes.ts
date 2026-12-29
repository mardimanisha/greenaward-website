import { forms } from "@/content/forms";
import { legalLinks } from "@/content/navigation";
import { articles } from "@/content/news";
import { pages } from "@/content/pages";
import { programmes } from "@/content/programmes";

/**
 * Every public path the site can render, derived from the content. Shared by the sitemap and by
 * the proxy, which uses it to return a real 404 for unknown slugs before the page starts streaming.
 * No "server-only" here: the proxy imports it.
 */

const staticPaths = ["/", "/news", "/contact", "/search", "/incentive-providers/directory", "/certified-ships"];

export function getAllPaths(): string[] {
  return [
    ...new Set([
      ...staticPaths,
      ...pages.map((page) => page.path),
      ...programmes.map((programme) => `/inland/programmes/${programme.slug}`),
      ...articles.map((article) => `/news/${article.slug}`),
      ...forms.map((form) => `/apply/${form.slug}`),
      ...legalLinks.map((link) => link.href),
    ]),
  ];
}

