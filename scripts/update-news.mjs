/**
 * Copies the complete news articles from greenaward.org into src/content/news-full.json and their
 * pictures into public/images/news.
 *
 *   npm run news:update             import every article in src/content/news.ts
 *   npm run news:update -- --check  only read the pages and report what would be imported
 *
 * The articles are the ones with a `source` address in src/content/news.ts. Where Green Award also
 * published a Dutch version, that one is taken over too. Only plain text markup is kept.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { articles } from "@/content/news";
import { get, plain, readArticle } from "./article-html.mjs";

const check = process.argv.includes("--check");
const imageDir = new URL("../public/images/news/", import.meta.url);
const output = new URL("../src/content/news-full.json", import.meta.url);

const images = new Map();
function imageSaver(slug) {
  let number = 0;
  return (url) => {
    if (!images.has(url)) {
      const file = `${slug}-${++number}.webp`;
      images.set(
        url,
        (async () => {
          const { data, info } = await sharp(Buffer.from(await (await get(url)).arrayBuffer()))
            .rotate()
            .resize({ width: 1400, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toBuffer({ resolveWithObject: true });
          return { file, data, src: `/images/news/${file}`, width: info.width, height: info.height };
        })(),
      );
    }
    return images.get(url);
  };
}

async function importArticle(article) {
  const page = await (await get(article.source)).text();
  const saveImage = imageSaver(article.slug);
  const texts = { en: await readArticle(page, { base: article.source, locale: "en", saveImage }) };
  const dutch = page.match(/hreflang="nl" href="([^"]+)"/)?.[1];
  if (dutch) texts.nl = await readArticle(await (await get(dutch)).text(), { base: dutch, locale: "nl", saveImage });
  return [article.slug, texts];
}

const queue = articles.filter((article) => article.source);
const results = [];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let article; (article = queue.shift()); ) results.push(await importArticle(article));
  }),
);
const order = articles.map((article) => article.slug);
results.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));

for (const [slug, texts] of results) {
  for (const [locale, html] of Object.entries(texts)) {
    const words = plain(html).split(" ").length;
    const count = (tag) => html.split(`<${tag}`).length - 1;
    if (words < 40) throw new Error(`${slug} (${locale}) has only ${words} words; nothing was changed.`);
    console.log(`${slug} (${locale}): ${words} words, ${count("h2") + count("h3") + count("h4")} headings, ${count("img")} pictures, ${count("a ")} links`);
  }
}

if (check) console.log(`\nChecked ${results.length} articles and ${images.size} pictures; nothing was changed.`);
else {
  const files = await Promise.all(images.values());
  mkdirSync(imageDir, { recursive: true });
  const keep = new Set(files.map((image) => image.file));
  for (const file of readdirSync(imageDir)) if (file.endsWith(".webp") && !keep.has(file)) rmSync(fileURLToPath(new URL(file, imageDir)));
  for (const image of files) writeFileSync(new URL(image.file, imageDir), image.data);
  writeFileSync(output, `${JSON.stringify(Object.fromEntries(results), null, 1)}\n`);
  console.log(`\nImported ${results.length} articles and ${files.length} pictures.`);
}
