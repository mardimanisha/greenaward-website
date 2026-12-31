/**
 * Gettext-style translation: the English text is the key. A missing translation falls back to
 * English, so an incomplete catalog never breaks a page. Pure; used on the server and in the browser.
 */
export type Messages = Record<string, string>;
export type TranslationValues = Record<string, string | number>;
export type Translate = (source: string, values?: TranslationValues) => string;

export function createTranslator(messages: Messages): Translate {
  return (source, values) => {
    const text = messages[source] || source;
    return values ? text.replace(/\{(\w+)\}/g, (match, name: string) => (name in values ? String(values[name]) : match)) : text;
  };
}

/** Fields that hold identifiers, URLs or codes, never visible text. */
const nonTextKeys = new Set(["href", "src", "id", "slug", "path", "section", "type", "kind", "icon", "sector", "sectors", "programme", "tone", "date", "newsType", "onlyFor", "criteria", "area", "side", "fit", "pattern", "level", "number", "certificate", "expires", "holder", "currentHref", "source", "subject"]);

/** Returns a copy of `value` with every visible string translated. Structure, ids and URLs are untouched. */
export function translateDeep<T>(value: T, t: Translate): T {
  if (typeof value === "string") return t(value) as T;
  if (Array.isArray(value)) return value.map((item) => translateDeep(item, t)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, nonTextKeys.has(key) ? item : translateDeep(item, t)]),
    ) as T;
  }
  return value;
}
