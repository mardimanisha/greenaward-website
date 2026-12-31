/**
 * Copies the texts about Green Award itself from greenaward.org into src/content/organisation.json and
 * their pictures into public/images/organisation.
 *
 *   npm run organisation:update             import everything
 *   npm run organisation:update -- --check  only read the pages and report what would be imported
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { get, plain, readArticle } from "./article-html.mjs";

/** Page addresses by language, and the least number of parts and words each must have. */
const pages = {
  about: { parts: 3, words: 250, en: "https://greenaward.org/sea-shipping/organisation/" },
  mission: { parts: 2, words: 20, en: "https://greenaward.org/sea-shipping/organisation/mission-vision/" },
  responsibility: { parts: 3, words: 350, en: "https://greenaward.org/sea-shipping/organisation/our-responsibility/" },
  inland: { parts: 3, words: 130, en: "https://greenaward.org/inland-shipping/about-green-award/", nl: "https://greenaward.org/inland-shipping/nl/about-green-award/" },
};
const check = process.argv.includes("--check");
const imageDir = new URL("../public/images/organisation/", import.meta.url);
const output = new URL("../src/content/organisation.json", import.meta.url);

/** The server sometimes drops a connection; a second try works. */
async function load(url, tries = 4) {
  for (let attempt = 1; ; attempt++) {
    try {
      return Buffer.from(await (await get(url)).arrayBuffer());
    } catch (error) {
      if (attempt === tries || error.message.endsWith("HTTP 404")) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
}

/** WordPress keeps a "-scaled" version of very large photos: the same picture without the 10 MB. */
const loadPicture = (url) => load(url.replace(/(?:-scaled)?(\.\w+)$/, "-scaled$1")).catch(() => load(url));

const images = new Map();
/** Pictures shown small on greenaward.org ("-300x226") stay small here, but come from the sharper original. */
function saveImage(url) {
  if (!images.has(url)) {
    const file = `${decodeURIComponent(url).split("/").at(-1).replace(/(-\d+x\d+)?\.\w+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webp`;
    images.set(
      url,
      (async () => {
        const { data, info } = await sharp(await loadPicture(url.replace(/-\d+x\d+(\.\w+)$/, "$1")))
          .rotate()
          .resize({ width: /-\d+x\d+\.\w+$/.test(url) ? 420 : 1400, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer({ resolveWithObject: true });
        return { file, data, src: `/images/organisation/${file}`, width: info.width, height: info.height };
      })(),
    );
  }
  return images.get(url);
}

/** One part per heading; a part keeps the pictures that stand above its heading. */
async function readParts(url, locale) {
  const page = (await load(url)).toString("utf8");
  const parts = [];
  for (const section of page.split(/<section\b/).slice(1)) {
    if (!/\bwp-editor\b/.test(section)) continue;
    const title = plain(section.match(/<h2 class="c-content__title">(.*?)<\/h2>/s)?.[1] ?? "");
    const background = section.match(/c-split-content__image[^>]*url\('([^']+)'\)/)?.[1];
    // A section can have several columns of text.
    const columns = section.split(/(?=<div class="[^"]*\bwp-editor\b)/).slice(1);
    const texts = await Promise.all(columns.map((column) => readArticle(column, { base: url, locale, saveImage })));
    // Titles in the Dutch page are one level lower.
    const html = texts.join("").replace(/<(\/?)h3>/g, "<$1h2>");
    const picture = background && (await saveImage(background.replace(/-scaled(\.\w+)$/, "$1")));
    const [before, ...rest] = html.split(/<h2>(.*?)<\/h2>/s);
    if (title) parts.push({ heading: title, html: before });
    for (let i = 0; i < rest.length; i += 2) parts.push({ heading: plain(rest[i]), html: (i === 0 && !title ? before : "") + rest[i + 1] });
    if (picture) parts.at(-1).html += `<figure><img src="${picture.src}" alt="" width="${picture.width}" height="${picture.height}" loading="lazy" decoding="async"></figure>`;
  }
  // Visitors stay on this website.
  return parts.map(({ heading, html }) => ({ heading, html: html.replace(/<a href="https?:\/\/(?:www\.)?greenaward\.org[^"]*">(.*?)<\/a>/gs, "$1") }));
}

const result = Object.fromEntries(
  await Promise.all(
    Object.entries(pages).map(async ([name, { parts: minimum, words: least, ...sources }]) => {
      const texts = await Promise.all(Object.entries(sources).map(async ([locale, url]) => [locale, await readParts(url, locale)]));
      for (const [locale, parts] of texts) {
        const words = plain(parts.map((part) => part.html).join(" ")).split(" ").length;
        if (parts.length < minimum || words < least || parts.some((part) => !part.heading || !part.html)) throw new Error(`${name} (${locale}) looks incomplete: ${words} words in ${parts.length} parts. Nothing was changed.`);
        console.log(`${name} (${locale}): ${words} words in ${parts.length} parts`);
      }
      return [name, Object.fromEntries(texts)];
    }),
  ),
);
const files = await Promise.all(images.values());

if (check) console.log(`\nChecked ${Object.keys(result).length} pages and ${files.length} pictures; nothing was changed.`);
else {
  mkdirSync(imageDir, { recursive: true });
  const keep = new Set(files.map(({ file }) => file));
  for (const file of readdirSync(imageDir)) if (file.endsWith(".webp") && !keep.has(file)) rmSync(fileURLToPath(new URL(file, imageDir)));
  for (const { file, data } of files) writeFileSync(new URL(file, imageDir), data);
  writeFileSync(output, `${JSON.stringify(result, null, 1)}\n`);
  console.log(`\nImported ${Object.keys(result).length} pages and ${files.length} pictures.`);
}
