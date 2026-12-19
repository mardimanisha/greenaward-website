/**
 * Locale settings and URL helpers. Pure functions, safe in the proxy, server and browser.
 *
 * English is the default and keeps unprefixed URLs (/seagoing); other languages are prefixed
 * (/nl/seagoing). Internally every route lives under app/[lang], and the proxy maps one to the other.
 */
export const locales = ["en", "nl", "de", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  nl: "Nederlands",
  de: "Deutsch",
  fr: "Français",
};

/** BCP 47 tags for dates and Open Graph. */
export const localeTags: Record<Locale, string> = {
  en: "en-GB",
  nl: "nl-NL",
  de: "de-DE",
  fr: "fr-FR",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** True for links that leave the site or point within the page. */
function isExternal(href: string): boolean {
  return !href.startsWith("/") || href.startsWith("//");
}

/** "/seagoing" → "/nl/seagoing" (English stays unprefixed). Query strings and hashes are kept. */
export function localizePath(href: string, locale: Locale): string {
  if (isExternal(href) || locale === defaultLocale) return href;
  return href === "/" ? `/${locale}` : /^\/[?#]/.test(href) ? `/${locale}${href.slice(1)}` : `/${locale}${href}`;
}

/** "/nl/seagoing" → { locale: "nl", path: "/seagoing", prefixed: true }. */
export function splitLocale(pathname: string): { locale: Locale; path: string; prefixed: boolean } {
  const [, first, ...rest] = pathname.split("/");
  if (isLocale(first)) return { locale: first, path: `/${rest.join("/")}`, prefixed: true };
  return { locale: defaultLocale, path: pathname || "/", prefixed: false };
}
