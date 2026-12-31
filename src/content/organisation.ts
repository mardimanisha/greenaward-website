import type { Locale } from "@/i18n/config";
import data from "@/content/organisation.json" with { type: "json" };

/** Pages about Green Award on greenaward.org */
export type OrganisationText = "about" | "mission" | "responsibility" | "inland";

/**
 * The texts by page and language, literally as published on greenaward.org. The HTML holds only the tags
 * allowed by the import script. Refresh with `npm run organisation:update`; do not edit the JSON by hand.
 */
export const organisationTexts = data as Partial<Record<OrganisationText, Partial<Record<Locale, { heading: string; html: string }[]>>>>;
