import "server-only";

import { getAllArticles, getAllPages, getProgrammes, getProviders } from "@/lib/content";

export interface SearchResult {
  title: string;
  href: string;
  excerpt: string;
  kind: "Page" | "Programme" | "News" | "Incentive provider";
}

/**
 * Simple site search over the static content. With a CMS this becomes a call to its search API
 * (or a hosted index); the page using it does not change. `kind` is an English label; translate it for display.
 */
async function buildIndex(): Promise<(SearchResult & { text: string })[]> {
  const [allPages, allProgrammes, allArticles, allProviders] = await Promise.all([getAllPages(), getProgrammes(), getAllArticles(), getProviders()]);
  const pages = allPages.map((page) => ({
    title: page.title,
    href: page.path,
    excerpt: page.summary,
    kind: "Page" as const,
    text: [page.title, page.summary, page.eyebrow, ...page.blocks.flatMap((block) => Object.values(block).filter((v) => typeof v === "string"))].join(" "),
  }));
  const programmes = allProgrammes.map((p) => ({ title: p.name, href: `/inland/programmes/${p.slug}`, excerpt: p.summary, kind: "Programme" as const, text: `${p.name} ${p.summary}` }));
  const news = allArticles.map((a) => ({ title: a.title, href: `/news/${a.slug}`, excerpt: a.excerpt, kind: "News" as const, text: `${a.title} ${a.excerpt} ${a.topic} ${a.body.join(" ")}` }));
  const providers = allProviders.map((p) => ({
    title: p.name,
    href: `/incentive-providers/directory?provider=${p.id}`,
    excerpt: [p.country, p.benefits[0]?.items[0]].filter(Boolean).join(" · "),
    kind: "Incentive provider" as const,
    text: `${p.name} ${p.country ?? ""}`,
  }));
  return [...pages, ...programmes, ...news, ...providers];
}

/** Searches the content in the language of the current request. */
export async function search(query: string, limit = 30): Promise<SearchResult[]> {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return (await buildIndex())
    .map((entry) => {
      const haystack = entry.text.toLowerCase();
      const title = entry.title.toLowerCase();
      const score = terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0) + (title.includes(term) ? 2 : 0), 0);
      const matchesAll = terms.every((term) => haystack.includes(term));
      return { entry, score: matchesAll ? score : 0 };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => ({ title: entry.title, href: entry.href, excerpt: entry.excerpt, kind: entry.kind }));
}
