/**
 * Copies the public documents (requirements, checklists, tariffs, infosheet, CO₂ letter) from greenaward.org
 * into public/documents, and lists them in src/content/downloads.json.
 *
 *   npm run downloads:update             import everything (about 60 MB)
 *   npm run downloads:update -- --check  only read the pages and report what would be imported
 *   npm run downloads:update -- --list   only update the list; files that are not here yet show "File coming soon"
 */
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { get, plain } from "./article-html.mjs";

const sea = "https://greenaward.org/sea-shipping/certificate-holders-ships/certification";
const inland = "https://greenaward.org/inland-shipping";
const check = process.argv.includes("--check");
const listOnly = process.argv.includes("--list");
const fileDir = new URL("../public/documents/", import.meta.url);
const output = new URL("../src/content/downloads.json", import.meta.url);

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
const page = async (url) => (await load(url)).toString("utf8").split("</header>").slice(1).join("");

/** Every file once, by address. */
const files = new Map();
function file(url, label) {
  const name = decodeURIComponent(url.split("/").at(-1));
  const extension = name.split(".").at(-1).toLowerCase();
  const formats = { pdf: "PDF", xlsx: "Excel", png: "PNG" };
  if (!formats[extension]) throw new Error(`Unexpected kind of file: ${url}`);
  if (![...files.values()].every((other) => other.name !== name || other.url === url)) throw new Error(`Two different files are called ${name}`);
  if (!files.has(url)) files.set(url, { url, name, format: formats[extension] });
  return { url, title: label };
}
/** The download sections of a page: a title with its files. */
const readGroups = (html) =>
  html.split(/<h2 class="c-downloads__title">/).slice(1).map((part) => ({
    title: plain(part.split("</h2>")[0]),
    files: [...part.matchAll(/<a href="([^"]+)" class="c-downloads__file".*?<div class="c-downloads__file-details">(.*?)<span>/gs)].map(([, url, label]) => file(url, plain(label))),
  }));
const version = (url) => url.match(/Version-(\d{4}(?:-\d+\.\d+)?)/i)?.[1];

const [seaPage, inlandPage, dutchPage, ghgPage, co2Page] = await Promise.all([
  page(`${sea}/requirement-checklist/`),
  page(`${inland}/requirements/`),
  page(`${inland}/nl/requirements/`),
  page(`${sea}/ghg-labels-co2-ch4/`),
  page(`${inland}/co2-registration-letter/`),
]);

/* Seagoing: general files, and three files per ship type */
const general = [];
const ships = [];
for (const group of readGroups(seaPage)) {
  const pick = (pattern) => group.files.find(({ title }) => pattern.test(title));
  const [requirements, office, ship] = [pick(/requirements/i), pick(/office audit/i), pick(/ship survey/i)];
  if (office && ship && requirements) ships.push({ name: group.title.replace(/ requirements$/i, ""), version: version(requirements.url), requirements, office, ship });
  for (const found of group.files) if (!(office && ship) || ![requirements, office, ship].includes(found)) if (!general.some(({ url }) => url === found.url)) general.push(found);
}
general.sort((a, b) => /tariff/i.test(b.title) - /tariff/i.test(a.title));

/* Inland: three programmes, each in four languages */
const programmes = { "inland-navigation": /inland navigation|binnenschifffahrt|navigation intérieure|binnenvaart/i, "river-cruise-vessels": /vessels|schiffe|bateaux|cruiseschepen/i, "river-cruise-terminals": /termina/i };
const inlandFiles = {};
for (const [html, dutch] of [[inlandPage, false], [dutchPage, true]]) {
  for (const group of readGroups(html)) {
    const locale = dutch ? "nl" : /^deutsch/i.test(group.title) ? "de" : /^fran/i.test(group.title) ? "fr" : "en";
    const programme = Object.keys(programmes).findLast((name) => programmes[name].test(group.title));
    const year = group.title.match(/20\d\d/)?.[0];
    if (!programme || !year || group.files.length !== 3) throw new Error(`Unexpected group of files: ${group.title}`);
    const [requirements, guide, tariffs] = group.files;
    inlandFiles[programme] ??= { version: year, files: {} };
    inlandFiles[programme].files[locale] = { requirements, guide, tariffs };
  }
}

/* The infosheet and the letter about CO₂ registration */
const upload = /<a[^>]*?href="([^"]+\/uploads\/[^"]+)"[^>]*>(.*?)<\/a>/gs;
const infosheet = [...ghgPage.matchAll(upload)].filter(([, url]) => /infosheet/i.test(url)).map(([, url]) => file(url, "GHG label infosheet"))[0];
const letters = Object.fromEntries([...co2Page.matchAll(upload)].filter(([, url]) => /-CO2-(NL|EN|DE|FR)_/.test(url)).map(([, url]) => [url.match(/-CO2-(\w\w)_/)[1].toLowerCase(), file(url, "")]));

const complete = ships.length >= 10 && general.length >= 5 && ships.every((ship) => ship.version) && Object.keys(inlandFiles).length === 3 && Object.values(inlandFiles).every(({ files: languages }) => Object.keys(languages).length === 4) && infosheet && Object.keys(letters).length === 4;
console.log(`Seagoing: ${general.length} general files, ${ships.length} ship types (${ships.map((ship) => `${ship.name} ${ship.version}`).join(", ")})`);
console.log(`Inland: ${Object.entries(inlandFiles).map(([name, { version: year, files: languages }]) => `${name} ${year} (${Object.keys(languages).join(", ")})`).join("; ")}`);
console.log(`Infosheet: ${infosheet ? "yes" : "no"}; CO₂ letter: ${Object.keys(letters).join(", ")}; ${files.size} different files`);
if (!complete) throw new Error("The pages look incomplete. Nothing was changed.");

if (check) console.log("\nChecked; nothing was changed.");
else {
  mkdirSync(fileDir, { recursive: true });
  if (!listOnly) {
    const queue = [...files.values()];
    const loaded = [];
    let done = 0;
    // Three at a time: the server drops connections when it is asked for more.
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        for (let entry; (entry = queue.shift()); ) {
          const data = await load(entry.url);
          const head = data.subarray(0, 4).toString("latin1");
          if (head !== { PDF: "%PDF", Excel: "PK\x03\x04", PNG: "\x89PNG" }[entry.format]) throw new Error(`${entry.name} is not a ${entry.format} file. Nothing was changed.`);
          loaded.push([entry.name, data]);
          console.log(`${++done}/${files.size} ${entry.name}`);
        }
      }),
    );
    for (const [name, data] of loaded) writeFileSync(new URL(encodeURIComponent(name), fileDir), data);
    const keep = new Set(loaded.map(([name]) => name));
    for (const name of readdirSync(fileDir)) if (!keep.has(name)) rmSync(fileURLToPath(new URL(encodeURIComponent(name), fileDir)));
  }
  /** What the website needs to know about a file; without `href` it is not here yet. */
  const describe = ({ url, title }) => {
    const { name, format } = files.get(url);
    const path = new URL(encodeURIComponent(name), fileDir);
    return { title, format, ...(existsSync(path) && { href: `/documents/${encodeURIComponent(name)}`, size: statSync(path).size }) };
  };
  const result = {
    updated: new Date().toISOString().slice(0, 10),
    seagoing: { general: general.map(describe), ships: ships.map((ship) => ({ ...ship, requirements: describe(ship.requirements), office: describe(ship.office), ship: describe(ship.ship) })) },
    inland: Object.fromEntries(Object.entries(inlandFiles).map(([name, { version: year, files: languages }]) => [name, { version: year, files: Object.fromEntries(Object.entries(languages).map(([locale, set]) => [locale, Object.fromEntries(Object.entries(set).map(([kind, found]) => [kind, describe(found)]))])) }])),
    infosheet: describe(infosheet),
    letters: Object.fromEntries(Object.entries(letters).map(([locale, found]) => [locale, describe(found)])),
  };
  writeFileSync(output, `${JSON.stringify(result, null, 1)}\n`);
  console.log(listOnly ? "\nList updated." : `\nImported ${files.size} files.`);
}
