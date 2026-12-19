import { localeTags, type Locale } from "@/i18n/config";

const formatters = new Map<string, Intl.DateTimeFormat>();

/** "2026-11-10" → "10 November 2026" (or "10 november 2026", "10. November 2026", …) in UTC. */
export function formatDate(iso: string, locale: Locale, style: "long" | "short" = "long"): string {
  const key = `${locale}:${style}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(localeTags[locale], { day: "numeric", month: style, year: "numeric", timeZone: "UTC" });
    formatters.set(key, formatter);
  }
  return formatter.format(new Date(`${iso}T00:00:00Z`));
}
