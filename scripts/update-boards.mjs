/**
 * Copies the three governing boards from greenaward.org into src/content/boards.json (introductions,
 * members, organisations and biographies) and the members' photos into public/images/boards.
 *
 *   npm run boards:update             import everything
 *   npm run boards:update -- --check  only read the pages and report what would be imported
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { get, plain, readArticle } from "./article-html.mjs";

const OVERVIEW = "https://greenaward.org/sea-shipping/organisation/governing-boards/";
const check = process.argv.includes("--check");
const imageDir = new URL("../public/images/boards/", import.meta.url);
const output = new URL("../src/content/boards.json", import.meta.url);

const read = (html, base) => readArticle(html, { base, locale: "en", saveImage: async () => null });
const slugify = (name) => name.normalize("NFD").replace(/[^\w\s-]/g, "").trim().toLowerCase().replace(/[\s_-]+/g, "-");
/** Member names carry their function in the board: "D. Mattheou (Chairman)". */
const text = (html, name) => plain(html.match(new RegExp(`class="${name}"[^>]*>(.*?)</`, "s"))?.[1] ?? "");

/** The server sometimes drops a connection; a second try works. */
async function retry(action, tries = 4) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await action();
    } catch (error) {
      if (attempt === tries) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
}
const load = (url) => retry(async () => (await get(url)).text());

/** The website shows small thumbnails; the picture they were made from is sharper. */
async function photo(url, file) {
  const original = await fetch(url.replace(/-\d+x\d+(\.\w+)$/, "$1"), { signal: AbortSignal.timeout(30_000) });
  const response = original.ok ? original : await get(url);
  const data = await sharp(Buffer.from(await response.arrayBuffer()))
    .rotate()
    .flatten({ background: "#ffffff" })
    .resize({ width: 320, height: 320, fit: "cover", position: "top", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
  return { file, data };
}

const images = [];

async function readMembers(url) {
  const page = await load(url);
  return Promise.all(
    page
      .split(/<div class="c-people__person">/)
      .slice(1)
      .map(async (html) => {
        const name = text(html, "c-people__person-title");
        const member = { name, role: text(html, "c-people__person-subtitle") };
        const source = html.match(/class="c-people__person-img"[^>]*src="([^"]+)"/)?.[1];
        if (source) {
          const file = `${slugify(name.replace(/\(.*?\)/g, ""))}.webp`;
          images.push(() => retry(() => photo(source, file)));
          member.photo = `/images/boards/${file}`;
        }
        if (html.includes("c-datatable__modal-content")) member.about = await read(html, url);
        return member;
      }),
  );
}

const overview = await read(await load(OVERVIEW), OVERVIEW);
// Per board: a heading, the introduction and a link to the members' list.
const parts = [...overview.matchAll(/<(p|h[2-4])>(.*?)<\/\1>/gs)].map(([, , html]) => html);
const boards = await Promise.all(
  parts.flatMap((html, index) => {
    const url = html.match(/href="(https:\/\/greenaward\.org\/[^"]*board[^"]*)"/)?.[1];
    if (!url) return [];
    const [title, intro] = parts.slice(index - 2, index).map(plain);
    return [readMembers(url).then((members) => ({ id: slugify(title.replace(/^The /, "")), title, intro, members }))];
  }),
);
const files = [];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let next; (next = images.shift()); ) files.push(await next());
  }),
);

for (const { title, intro, members } of boards) {
  console.log(`${title}: ${members.length} members, ${members.filter((m) => m.photo).length} photos, ${members.filter((m) => m.about).length} biographies`);
  if (!title || intro.length < 40 || !members.length || members.some((m) => !m.name)) throw new Error(`${title || "A board"} looks incomplete. Nothing was changed.`);
}
if (boards.length !== 3) throw new Error(`Found ${boards.length} boards instead of 3. Nothing was changed.`);
if (new Set(files.map(({ file }) => file)).size !== files.length) throw new Error("Two members have the same photo name. Nothing was changed.");

if (check) console.log(`\nChecked 3 boards and ${files.length} photos; nothing was changed.`);
else {
  mkdirSync(imageDir, { recursive: true });
  const keep = new Set(files.map(({ file }) => file));
  for (const file of readdirSync(imageDir)) if (file.endsWith(".webp") && !keep.has(file)) rmSync(fileURLToPath(new URL(file, imageDir)));
  for (const { file, data } of files) writeFileSync(new URL(file, imageDir), data);
  writeFileSync(output, `${JSON.stringify(boards, null, 1)}\n`);
  console.log(`\nImported 3 boards and ${files.length} photos.`);
}
