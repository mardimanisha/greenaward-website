import type { Locale } from "@/i18n/config";
import data from "@/content/vacancies-full.json" with { type: "json" };

export interface VacancySection {
  /** Empty for the introduction */
  heading: string;
  html: string;
}

/**
 * Complete vacancy texts by slug and language, as published on greenaward.org. The HTML holds only the
 * tags allowed by the import script. Refresh with `npm run vacancies:update`; do not edit the JSON by hand.
 */
export const fullVacancies = data as Record<string, Partial<Record<Locale, VacancySection[]>>>;
