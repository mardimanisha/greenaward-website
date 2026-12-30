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

const { articles } = await import("@/content/news");
const check = process.argv.includes("--check");
const imageDir = new URL("../public/images/news/", import.meta.url);
const output = new URL("../src/content/news-full.json", import.meta.url);

const blocks = new Set(["p", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "table", "thead", "tbody", "tr", "td", "th"]);
const inline = new Set(["strong", "em", "a", "sub", "sup"]);
const rename = { b: "strong", i: "em", h1: "h2", h5: "h4", h6: "h4" };
const ignored = new Set(["script", "style", "noscript", "form", "svg", "button", "select", "textarea"]);
const voids = new Set(["img", "br", "hr", "input", "meta", "link", "source", "wbr", "embed", "track", "col"]);
const startsNewParagraph = new Set(["p", "h2", "h3", "h4", "ul", "ol", "blockquote", "table"]);

const named = { amp: "&", quot: '"', lt: "<", gt: ">", nbsp: " ", apos: "'", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…", euro: "€" };
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => named[name] ?? match);
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const attribute = (attributes, name) => {
  const found = attributes.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
  return found ? decode(found[1] ?? found[2]) : "";
};
const plain = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const simple = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
/** Cloudflare hides email addresses; the first byte is the key for the rest. */
const email = (hex) => hex.match(/../g).map((pair) => parseInt(pair, 16)).map((byte, _, all) => String.fromCharCode(byte ^ all[0])).slice(1).join("");

/** Addresses of articles that exist on this website lead to this website. */
const path = (url) => new URL(url).pathname.replace(/\/$/, "");
const own = new Map(articles.filter((article) => article.source).map((article) => [path(article.source), article.slug]));

function link(href, base, locale) {
  if (href.includes("/cdn-cgi/l/email-protection#")) return `mailto:${email(href.split("#")[1])}`;
  let url;
  try {
    url = new URL(href, base);
  } catch {
    return "";
  }
  if (!["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) return "";
  const slug = url.hostname.endsWith("greenaward.org") && own.get(path(url.href));
  return slug ? `${locale === "en" ? "" : `/${locale}`}/news/${slug}` : url.href;
}

/** Turns the article part of a page into clean HTML. `saveImage` returns { src, width, height } for a picture. */
export async function readArticle(html, { base, locale, saveImage }) {
  const start = html.search(/<div class="[^"]*\bwp-editor\b[^"]*">/);
  if (start < 0) throw new Error(`No article text found on ${base}`);
  const title = simple(plain(html.match(/<h2 class="c-content__title">(.*?)<\/h2>/s)?.[1] ?? ""));

  let out = "";
  let depth = 0;
  let skip = "";
  let caption = false;
  let open = [];
  const inside = (...tags) => open.some((tag) => tags.includes(tag));
  const close = (until) => {
    while (open.length > until) out += `</${open.pop()}>`;
  };
  const closeParagraph = () => {
    const at = open.findIndex((tag) => ["p", "h2", "h3", "h4"].includes(tag));
    if (at >= 0) close(at);
    else if (open.length && open.every((tag) => inline.has(tag))) close(0);
  };

  for (const [token, comment, end, rawName, attributes = ""] of html.slice(start).matchAll(/(<!--.*?-->)|<(\/?)([a-z][a-z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|[^<]+|</gis)) {
    if (comment) continue;
    const raw = rawName?.toLowerCase();
    if (skip) {
      if (end && raw === skip) skip = "";
      continue;
    }
    if (raw === "div") {
      depth += end ? -1 : 1;
      if (depth === 0) break;
      closeParagraph();
      continue;
    }
    if (raw && !end && ignored.has(raw)) {
      skip = raw;
      continue;
    }

    if (!raw) {
      const text = decode(token).replace(/[\s\u00a0]+/g, " ");
      if (!text.trim() && !open.length) continue;
      if (caption) {
        // Belongs to the picture just before it.
        out = out.replace(/(?:<\/figcaption>)?<\/figure>$/, (match) => `${match.startsWith("</figc") ? "" : "<figcaption>"}${escape(text)}</figcaption></figure>`);
        continue;
      }
      if (!open.some((tag) => blocks.has(tag))) {
        out += "<p>";
        open.unshift("p");
      }
      out += escape(text);
      continue;
    }

    const name = rename[raw] ?? raw;
    const classes = attribute(attributes, "class");
    if (name === "figcaption" || (name === "p" && !end && classes.includes("wp-caption-text"))) {
      if (!end) closeParagraph();
      caption = !end;
      continue;
    }
    if (caption && name === "p" && end) {
      caption = false;
      continue;
    }
    if (caption) continue;

    if (name === "br") {
      if (open.length) out += "<br>";
    } else if (name === "img") {
      const src = attribute(attributes, "data-src") || attribute(attributes, "data-lazy-src") || attribute(attributes, "src");
      if (!src || src.startsWith("data:")) continue;
      const image = await saveImage(new URL(src, base).href);
      if (!image) continue;
      const tag = `<img src="${image.src}" alt="${escape(attribute(attributes, "alt"))}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">`;
      if (inside("li", "td", "th")) out += tag;
      else {
        closeParagraph();
        out += `<figure>${tag}</figure>`;
      }
    } else if ((name === "iframe" || name === "source" || name === "video") && !end) {
      const src = attribute(attributes, "data-src") || attribute(attributes, "src");
      if (!src || src === "about:blank") continue;
      const url = new URL(src, base);
      const id = url.href.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/)?.[1];
      closeParagraph();
      out += `<p><a href="${escape(id ? `https://www.youtube.com/watch?v=${id}` : url.href)}">${locale === "nl" ? "Bekijk de video" : "Watch the video"}</a></p>`;
    } else if (raw === "span" && !end && attribute(attributes, "data-cfemail")) {
      out += escape(email(attribute(attributes, "data-cfemail")));
      skip = "span";
    } else if (raw === "a" && !end && attribute(attributes, "data-cfemail")) {
      const address = escape(email(attribute(attributes, "data-cfemail")));
      out += `<a href="mailto:${address}">${address}</a>`;
      skip = "a";
    } else if (blocks.has(name) || inline.has(name)) {
      if (end) {
        const at = open.lastIndexOf(name);
        if (at >= 0) close(at);
        continue;
      }
      if (voids.has(name) || (name === "strong" && inside("h2", "h3", "h4"))) continue;
      if (startsNewParagraph.has(name)) closeParagraph();
      if (inline.has(name) && !open.some((tag) => blocks.has(tag))) {
        out += "<p>";
        open.push("p");
      }
      if (name === "a") {
        const href = link(attribute(attributes, "href"), base, locale);
        if (!href || inside("a")) continue;
        out += `<a href="${escape(href)}">`;
      } else out += `<${name}>`;
      open.push(name);
    }
  }
  close(0);

  // Leftovers of the editor: empty elements, line breaks at the edges, and the title repeated above the text.
  for (let before = ""; before !== out; ) {
    before = out;
    out = out
      .replace(/<(p|h[234]|strong|em|a|li|ul|ol|blockquote|sub|sup|td)(?: [^>]*)?>((?:\s|<br>)*)<\/\1>/g, (match, tag) => (tag === "td" ? match : " "))
      .replace(/(<(?:p|h[234]|li|blockquote)>)(?:\s|<br>)+/g, "$1")
      .replace(/(?:\s|<br>)+(<\/(?:p|h[234]|li|blockquote)>)/g, "$1");
  }
  out = out.replace(/>\s+(?=<\/?(?:p|h[234]|ul|ol|li|figure|blockquote|table|thead|tbody|tr|td|th)\b)/g, ">").trim();
  const heading = out.match(/^((?:<figure>.*?<\/figure>)*)<(h[234])>(.*?)<\/\2>/s);
  if (heading && title && simple(plain(heading[3])) === title) out = heading[1] + out.slice(heading[0].length);
  return out;
}

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response;
}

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
