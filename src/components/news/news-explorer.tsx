"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useTransition } from "react";

import { NewsCard } from "@/components/news/news-card";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { newsTypeLabels, sectorLabels } from "@/content/news";
import { useI18n } from "@/i18n/client";
import { filterNews, isNewsType, isSector, newsTypes, sectors } from "@/lib/news";
import type { NewsArticle, NewsType, Sector } from "@/types/content";

const toggleItemClass = "h-9 px-3.5 text-[13.5px] font-semibold data-[state=on]:bg-navy data-[state=on]:text-white";

/**
 * Filters for News & Media (type × sector × text). State lives in the URL,
 * so filtered views can be shared and linked to from the homepage chips.
 */
export function NewsExplorer({ articles }: { articles: NewsArticle[] }) {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const typeParam = searchParams.get("type");
  const sectorParam = searchParams.get("sector");
  const type: NewsType | "all" = isNewsType(typeParam) ? typeParam : "all";
  const sector: Sector | "all" = isSector(sectorParam) ? sectorParam : "all";
  const query = searchParams.get("q") ?? "";

  const visible = useMemo(
    () => filterNews(articles, { type, sector, query }),
    [articles, type, sector, query],
  );

  function update(key: "type" | "sector" | "q", value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-border pb-6 xl:flex-row xl:items-center">
        <ToggleGroup type="single" variant="outline" value={type} onValueChange={(value) => update("type", value || "all")} aria-label={t("Content type")} className="flex-wrap">
          <ToggleGroupItem value="all" className={toggleItemClass}>
            {t("All types")}
          </ToggleGroupItem>
          {newsTypes.map((item) => (
            <ToggleGroupItem key={item} value={item} className={toggleItemClass}>
              {t(newsTypeLabels[item])}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline" value={sector} onValueChange={(value) => update("sector", value || "all")} aria-label={t("Sector")} className="flex-wrap">
          <ToggleGroupItem value="all" className={toggleItemClass}>
            {t("All sectors")}
          </ToggleGroupItem>
          {sectors.map((item) => (
            <ToggleGroupItem key={item} value={item} className={toggleItemClass}>
              {t(sectorLabels[item])}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="relative xl:ml-auto xl:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            defaultValue={query}
            onChange={(event) => update("q", event.target.value)}
            placeholder={t("Search news…")}
            aria-label={t("Search news")}
            className="h-9 pl-9"
          />
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        {t(visible.length === 1 ? "{count} item" : "{count} items", { count: visible.length })}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <li key={article.slug} className="flex">
              <NewsCard article={article} className="w-full" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-2xl bg-foam p-8 text-center text-muted-foreground">{t("Nothing matches these filters yet.")}</p>
      )}
    </div>
  );
}
