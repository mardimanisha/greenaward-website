import { lang } from "next/root-params";

import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { contentMessages, uiMessages } from "@/i18n/messages";
import { createTranslator, translateDeep, type Translate } from "@/i18n/translator";

/** The locale of the current request, read from the [lang] root segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}

const translators = new Map<Locale, Translate>();

/** Translator for the current request, covering interface and content text. */
export async function getTranslator(): Promise<Translate> {
  return translatorFor(await getLocale());
}

export function translatorFor(locale: Locale): Translate {
  let t = translators.get(locale);
  if (!t) {
    t = createTranslator({ ...contentMessages[locale], ...uiMessages[locale] });
    translators.set(locale, t);
  }
  return t;
}

const localized = new Map<string, unknown>();

/** Translates a static content object once per locale and caches the result. */
export function localize<T>(key: string, value: T, locale: Locale): T {
  if (locale === defaultLocale) return value;
  const cacheKey = `${locale}:${key}`;
  if (!localized.has(cacheKey)) localized.set(cacheKey, translateDeep(value, translatorFor(locale)));
  return localized.get(cacheKey) as T;
}
