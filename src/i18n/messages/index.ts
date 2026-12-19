import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/translator";

import contentDe from "./content/de.json";
import contentFr from "./content/fr.json";
import contentNl from "./content/nl.json";
import uiDe from "./ui/de.json";
import uiFr from "./ui/fr.json";
import uiNl from "./ui/nl.json";

/**
 * Translation catalogs, keyed by the English source text.
 * - ui:      interface text (buttons, labels, filters). Small; also sent to the browser.
 * - content: page copy (pages, programmes, news, navigation). Server only.
 * English needs no catalog: the source text is the English text.
 */
export const uiMessages: Record<Locale, Messages> = { en: {}, nl: uiNl, de: uiDe, fr: uiFr };
export const contentMessages: Record<Locale, Messages> = { en: {}, nl: contentNl, de: contentDe, fr: contentFr };
