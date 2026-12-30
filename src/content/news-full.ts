import type { Locale } from "@/i18n/config";
import data from "@/content/news-full.json" with { type: "json" };

/**
 * Complete article texts by slug and language, as published on greenaward.org. The HTML holds only the
 * tags allowed by the import script. Refresh with `npm run news:update`; do not edit the JSON by hand.
 */
export const fullArticles = data as Record<string, Partial<Record<Locale, string>>>;
