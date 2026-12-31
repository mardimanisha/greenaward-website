/**
 * Translation coverage check.
 *
 *   npm run i18n:check            list what each language is missing
 *   npm run i18n:check -- --write add missing entries (empty) to the catalogs, for translators to fill
 *
 * Source strings come from two places:
 *  - content: every visible string in src/content (and the site description), walked like the
 *    runtime does, skipping ids and URLs. Catalog: src/i18n/messages/content/<locale>.json
 *  - ui: every string literal passed to t("…") in src, plus the label maps below.
 *    Catalog: src/i18n/messages/ui/<locale>.json (shipped to the browser, keep it to interface text)
 * Strings listed in src/i18n/messages/untranslatable.json (names, places, brands) are not reported.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const write = process.argv.includes("--write");
const locales = ["nl", "de", "fr"];

const nonTextKeys = new Set(["href", "src", "id", "slug", "path", "section", "type", "kind", "icon", "sector", "sectors", "programme", "tone", "date", "newsType", "onlyFor", "criteria", "area", "side", "fit", "pattern", "level", "number", "certificate", "expires", "holder", "currentHref", "source", "subject"]);
const hasLetters = (s) => /\p{L}/u.test(s);

function walk(value, out) {
  if (typeof value === "string") {
    if (hasLetters(value)) out.add(value);
  } else if (Array.isArray(value)) value.forEach((item) => walk(item, out));
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) if (!nonTextKeys.has(key)) walk(item, out);
  }
}

// ---- content strings
const content = new Set();
const navigation = await import("@/content/navigation");
const { homeContent } = await import("@/content/home");
const { pages } = await import("@/content/pages");
const { programmes } = await import("@/content/programmes");
const { articles, newsTypeLabels, sectorLabels } = await import("@/content/news");
const { documents } = await import("@/content/documents");
const { providers, mapAreas, headquarters } = await import("@/content/providers");
const { forms, contactForm } = await import("@/content/forms");
const { legalTexts } = await import("@/content/legal");
const { certifiedShips } = await import("@/content/certified");
const { criterionLabels } = await import("@/lib/providers");
const { siteConfig } = await import("@/config/site");
walk([navigation, homeContent, pages, programmes, articles, documents, providers, mapAreas, headquarters.label, forms, contactForm, legalTexts], content);
walk(certifiedShips.map(({ type, labels }) => [type, labels ?? []]), content);
certifiedShips.forEach((ship) => content.add(ship.type));
walk([siteConfig.tagline, siteConfig.description, siteConfig.contact.address], content);

// ---- ui strings
const ui = new Set([...Object.values(newsTypeLabels), ...Object.values(sectorLabels), ...Object.values(criterionLabels)]);
["Page", "Programme", "News", "Incentive provider"].forEach((s) => ui.add(s));
const files = [];
(function collect(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) collect(path);
    else if (/\.(ts|tsx)$/.test(name)) files.push(path);
  }
})(join(root, "src"));
for (const file of files) {
  const code = readFileSync(file, "utf8");
  for (const call of code.matchAll(/\bt\(((?:[^()"]|"(?:[^"\\]|\\.)*")*?)(?:,\s*\{|\))/g)) {
    for (const literal of call[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)) ui.add(JSON.parse(`"${literal[1]}"`));
  }
  for (const constant of code.matchAll(/const (?:TITLE|SUMMARY) = "((?:[^"\\]|\\.)*)"/g)) ui.add(JSON.parse(`"${constant[1]}"`));
}
for (const s of ui) content.delete(s);

// ---- compare
const messages = join(root, "src", "i18n", "messages");
const keep = new Set(JSON.parse(readFileSync(join(messages, "untranslatable.json"), "utf8")));
let missingTotal = 0;
for (const locale of locales) {
  const catalogs = Object.fromEntries(
    ["ui", "content"].map((kind) => [kind, JSON.parse(readFileSync(join(messages, kind, `${locale}.json`), "utf8"))]),
  );
  const known = (s) => Boolean(catalogs.ui[s] || catalogs.content[s]) || keep.has(s);
  const report = { ui: [...ui].filter((s) => !known(s)), content: [...content].filter((s) => !known(s)) };
  const total = report.ui.length + report.content.length;
  missingTotal += total;
  const sourceTotal = ui.size + content.size;
  console.log(`${locale}: ${sourceTotal - total}/${sourceTotal} translated` + (total ? `, ${report.ui.length} ui + ${report.content.length} content missing` : ""));
  if (!write) for (const [kind, list] of Object.entries(report)) list.forEach((s) => console.log(`  [${kind}] ${s}`));
  if (write && total) {
    for (const kind of ["ui", "content"]) {
      for (const s of report[kind]) catalogs[kind][s] = "";
      writeFileSync(join(messages, kind, `${locale}.json`), `${JSON.stringify(catalogs[kind], null, 2)}\n`);
    }
  }
  // Keys in a catalog that no longer exist in the source (renamed or removed text)
  const stale = [...Object.keys(catalogs.ui), ...Object.keys(catalogs.content)].filter((s) => !ui.has(s) && !content.has(s));
  if (stale.length) console.log(`  ${stale.length} unused: ${stale.slice(0, 5).map((s) => JSON.stringify(s)).join(", ")}${stale.length > 5 ? " …" : ""}`);
}
process.exitCode = missingTotal && !write ? 1 : 0;
