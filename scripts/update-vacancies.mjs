/**
 * Copies the complete job descriptions from greenaward.org into src/content/vacancies-full.json.
 *
 *   npm run vacancies:update             import every vacancy in src/content/vacancies.ts
 *   npm run vacancies:update -- --check  only read the pages and report what would be imported
 *
 * The slogan, the title and the address at the end are left out: the page itself shows those.
 */
import { writeFileSync } from "node:fs";

import { vacancySources } from "@/content/vacancies";
import { get, plain, readArticle } from "./article-html.mjs";

const check = process.argv.includes("--check");
const output = new URL("../src/content/vacancies-full.json", import.meta.url);

/** Headings within "Your profile"; every other heading starts a section. */
const subheadings = /^(essential|preferred|vereist|pré)$/i;
const closing = /^(interested|interesse)\s*\?/i;

function sections(html) {
  const result = [{ heading: "", html: "" }];
  // Lists never contain paragraphs here, so the text is a row of headings, paragraphs and lists.
  for (const [element, tag] of html.matchAll(/<(h[2-4]|p|ul|ol)>.*?<\/\1>/gs)) {
    const text = plain(element);
    if (closing.test(text)) break;
    const started = result.length > 1 || result[0].html;
    if (/^<p><strong><em>/.test(element) && !started) continue;
    const isHeading = tag.startsWith("h") || /^<p><strong>(?:(?!<\/strong>).)*<\/strong><\/p>$/s.test(element);
    if (!isHeading) result.at(-1).html += element;
    else if (subheadings.test(text)) result.at(-1).html += `<h3>${element.replace(/<[^>]+>/g, "").trim()}</h3>`;
    else if (started) result.push({ heading: text, html: "" });
  }
  return result.map(({ heading, html }) => ({
    heading,
    // Visitors stay on this website.
    html: html.replace(/<a href="https?:\/\/(?:www\.)?greenaward\.org[^"]*">(.*?)<\/a>/gs, "$1"),
  }));
}

const results = await Promise.all(
  vacancySources.map(async ({ slug, sources }) => {
    const texts = await Promise.all(
      Object.entries(sources).map(async ([locale, url]) => {
        const page = await (await get(url)).text();
        return [locale, sections(await readArticle(page, { base: url, locale, saveImage: async () => null }))];
      }),
    );
    return [slug, Object.fromEntries(texts)];
  }),
);

for (const [slug, texts] of results) {
  for (const [locale, parts] of Object.entries(texts)) {
    const words = plain(parts.map((part) => part.html).join(" ")).split(" ").length;
    if (words < 150 || parts.length < 4 || parts.some((part) => !part.html)) throw new Error(`${slug} (${locale}) looks incomplete: ${words} words in ${parts.length} parts. Nothing was changed.`);
    console.log(`${slug} (${locale}): ${words} words, ${parts.length} parts`);
  }
}

if (check) console.log(`\nChecked ${results.length} vacancies; nothing was changed.`);
else {
  writeFileSync(output, `${JSON.stringify(Object.fromEntries(results), null, 1)}\n`);
  console.log(`\nImported ${results.length} vacancies.`);
}
