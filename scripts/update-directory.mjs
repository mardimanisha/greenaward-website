/**
 * Copies the public lists of incentive providers and certificate holders, and both lists of benefits, from
 * greenaward.org into src/content/directory.json, and their logos into public/images/logos.
 *
 *   npm run directory:update                import everything
 *   npm run directory:update -- --check     only read the pages and report what would be imported
 *   npm run directory:update -- --no-logos  import the texts and keep the logos that are already here
 *
 * Names and email addresses of contact persons are left out: this repository is public.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { geoCentroid, geoContains, geoDistance } from "d3-geo";
import sharp from "sharp";
import { feature } from "topojson-client";

import { get, plain, simple } from "./article-html.mjs";

const sea = "https://greenaward.org/sea-shipping";
const inland = "https://greenaward.org/inland-shipping";
const sources = {
  seagoing: `${sea}/incentive-providers/list-of-incentive-providers/`,
  inland: `${inland}/incentive-providers/`,
  inlandDutch: `${inland}/nl/incentive-providers/`,
  holders: `${sea}/certificate-holders-ships/list-of-certificate-holders/`,
  holderBenefits: `${sea}/certificate-holders-ships/information/`,
  providerBenefits: `${sea}/incentive-providers/benefits-for-incentive-providers/`,
};
const check = process.argv.includes("--check");
const noLogos = process.argv.includes("--no-logos");
const logoDir = new URL("../public/images/logos/", import.meta.url);
const output = new URL("../src/content/directory.json", import.meta.url);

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

const slug = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const lines = (html) => html.split(/<br\s*\/?>|<\/p>/).map(plain).filter(Boolean);
const webAddress = (url) => (/^https?:\/\/[^\s"]+$/.test(url) ? url : undefined);

/* ---------- Countries ---------- */

const countryNames = {
  AR: /argentin/i, AU: /australia/i, BE: /belgium|belgi[eë]/i, BR: /brazil|brasil/i, CA: /canada/i, CH: /switzerland/i, CN: /china/i, CY: /cyprus/i, DE: /germany|deutschland/i,
  DK: /denmark/i, ES: /spain/i, FR: /france/i, GB: /united kingdom|england|scotland/i, GI: /gibraltar/i, GR: /greece/i, ID: /indonesia/i, IN: /india(?!n)/i, JP: /japan/i, KR: /korea/i,
  LT: /lithuania/i, LV: /latvia/i, NL: /netherlands|nederland/i, NO: /norway/i, NZ: /new zealand/i, OM: /oman/i, PH: /philippines/i, PT: /portugal/i, QA: /qatar/i, SG: /singapore/i,
  US: /united states|(?<![a-z])usa(?![a-z])/i, ZA: /south africa/i, AE: /emirates/i, TR: /turkey|türkiye/i, IT: /italy/i, MT: /malta/i, PL: /poland/i,
};
const atlas = createRequire(import.meta.url)("world-atlas/countries-50m.json");
const shapes = feature(atlas, atlas.objects.countries).features;
const shapeNames = Object.entries(countryNames);
/** Country from the address, or else from the place on the map. For a port the place goes first: the address can be a head office abroad. */
function countryOf(address, position, isPort) {
  const inside = position && isPort && shapes.find((shape) => geoContains(shape, [position[1], position[0]]));
  const code = inside && shapeNames.find(([, name]) => name.test(inside.properties.name))?.[0];
  const last = [...address].reverse().find((line) => shapeNames.some(([, name]) => name.test(line)));
  const written = last && shapeNames.find(([, name]) => name.test(last))[0];
  // Gibraltar is too small for this map.
  if (code && written !== "GI") return code;
  if (written) return written;
  if (!position) return undefined;
  const point = [position[1], position[0]];
  const found = shapes.find((shape) => geoContains(shape, point)) ?? shapes.toSorted((a, b) => geoDistance(geoCentroid(a), point) - geoDistance(geoCentroid(b), point))[0];
  return shapeNames.find(([, name]) => name.test(found.properties.name))?.[0];
}

/* ---------- Incentive providers ---------- */

const shipTypes = {
  "Bulk carriers": "bulk", "Chemical tankers": "chemical", "Container carriers": "container", "LNG carriers": "lng", "LPG carriers": "lpg", "Oil tankers": "oil", "Ro-Ro cargo ship": "roro", "Offshore supply ship": "offshore",
};
const levels = ["bronze", "silver", "gold", "platinum"];

/** Reads the two tables of a list: ports first, then other providers. */
function readProviders(page) {
  const positions = new Map([...page.matchAll(/data-google-maps-location="(-?[\d.]+),(-?[\d.]+)"\s+data-title="([^"]*)"/g)].map(([, lat, lon, title]) => [simple(plain(title)), [Number(lat), Number(lon)]]));
  const details = new Map([...page.matchAll(/data-modal-content="([^"]+)">(.*?)(?=data-modal-content="|<\/section>)/gs)].map(([, id, html]) => [id, html]));
  const tables = page.match(/<table class="c-datatable__table.*?<\/table>/gs) ?? [];
  if (tables.length !== 2) throw new Error(`Expected 2 lists of providers, found ${tables.length}. Nothing was changed.`);
  return tables.flatMap((table, index) =>
    table.split("<tbody")[1].match(/<tr>.*?<\/tr>/gs).map((row) => {
      // A provider without contact details has a name without a button.
      const [, id, label] = row.match(/data-modal="([^"]+)"[^>]*>(.*?)<\/button>/s) ?? [, , row.match(/data-label="Name">(.*?)<\/td>/s)[1]];
      const name = plain(label);
      const detail = (details.get(id) ?? "").split(/Address<\/h2>/)[1] ?? "";
      const paragraphs = detail.split(/<h2/)[0].match(/<p>.*?<\/p>/gs) ?? [];
      const contact = paragraphs.flatMap(lines);
      const isAddress = (line) => !/^(T|F|E|M|W)\b[.: ]|@|protected|^www\.|https?:|^(Ms|Mr|Mrs|Dhr|Mevr|Mw|Attn|Contact)\b|^\+?[\d ()+-]{8,}$/i.test(line);
      const address = lines(paragraphs[0] ?? "").filter(isAddress);
      const website = webAddress(detail.match(/<a href="([^"]+)" target="_blank"/)?.[1] ?? "");
      const found = [...row.split("data-label")[0].matchAll(/<li>(.*?)<\/li>/g)].map(([, type]) => type);
      return {
        name,
        kind: index === 0 ? "port" : "service",
        logo: row.match(/data-src="([^"]+)"/)?.[1],
        country: countryOf(contact.filter(isAddress), positions.get(simple(name)), index === 0),
        position: positions.get(simple(name)),
        types: found.map((type) => shipTypes[type]).filter(Boolean),
        benefits: [...row.split(/data-label="Benefits"/)[1].matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)].map(([, item]) => plain(item.replace(/<svg.*?<\/svg>/s, ""))).filter(Boolean),
        address,
        phone: contact.filter((line) => /^T\b[.: ]/.test(line)).map((line) => line.replace(/^T\b[.: ]*/, "")),
        website,
      };
    }),
  );
}

/* ---------- Benefits ---------- */

const allowed = (html) => html.replace(/<(\/?)(\w+)[^>]*>/g, (_, end, tag) => (tag === "strong" ? `<${end}strong>` : " ")).replace(/<strong>\s*<\/strong>/g, "").replace(/<strong>(.*?)\s+<\/strong>/g, "<strong>$1</strong> ").replace(/\s+/g, " ").replace(/&#8211;/g, " –").replace(/ {2,}/g, " ").replace(/ ([,.])/g, "$1").trim();
/** The lists of a page, each with the line of text above it. */
function readBenefits(page, heading) {
  const main = page.slice(page.indexOf(`>${heading}<`), page.indexOf("Go directly to"));
  const parts = [...main.matchAll(/<p[^>]*>(.*?)<\/p>|<ul[^>]*>(.*?)<\/ul>/gs)].map(([, text, list]) => (list ? { list: [...list.matchAll(/<li[^>]*>(.*?)<\/li>/gs)].map(([, item]) => allowed(item)) } : { text: plain(text) })).filter((part) => part.list || part.text);
  const groups = parts.flatMap((part, index) => (part.list ? [{ heading: parts[index - 1].text, items: part.list }] : []));
  const intro = parts.filter((part, index) => part.text && !parts[index + 1]?.list).map((part) => part.text);
  return { heading, intro, groups };
}

/* ---------- Import ---------- */

const pages = Object.fromEntries(await Promise.all(Object.entries(sources).map(async ([name, url]) => [name, (await load(url)).toString("utf8")])));
const dutch = new Map(readProviders(pages.inlandDutch).map((provider) => [simple(provider.name), provider.benefits]));

const byName = new Map();
for (const sector of ["seagoing", "inland"]) {
  for (const { types, benefits, ...provider } of readProviders(pages[sector])) {
    const key = simple(provider.name);
    const entry = byName.get(key) ?? { id: slug(provider.name), ...provider, sectors: [], criteria: [], benefits: {} };
    byName.set(key, entry);
    const named = levels.filter((level) => new RegExp(level, "i").test(benefits.join(" ")));
    entry.sectors.push(sector);
    entry.criteria.push(...(sector === "seagoing" ? types : named.length ? named : levels));
    entry.benefits[sector] = { en: benefits, ...(sector === "inland" && dutch.has(key) && { nl: dutch.get(key) }) };
    for (const field of ["country", "position", "logo", "website"]) entry[field] ??= provider[field];
    for (const field of ["address", "phone"]) if (!entry[field].length) entry[field] = provider[field];
  }
}
const providers = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));

const holders = pages.holders
  .split("<tbody")[1]
  .match(/<tr>.*?<\/tr>/gs)
  .map((row) => {
    const cell = row.match(/data-label="Name">(.*?)<\/td>/s)[1];
    const name = plain(cell);
    return { id: slug(name), name, logo: row.match(/data-src="([^"]+)"/)?.[1], website: webAddress(cell.match(/href="([^"]+)"/)?.[1] ?? "") };
  });

const benefits = {
  holders: readBenefits(pages.holderBenefits, "Benefits for certificate holders"),
  providers: readBenefits(pages.providerBenefits, "Benefits for incentive providers"),
};

const count = (sector) => providers.filter((provider) => provider.sectors.includes(sector)).length;
const items = (name) => benefits[name].groups.reduce((sum, group) => sum + group.items.length, 0);
const unique = new Set([...providers, ...holders].map(({ id }) => id));
if (count("seagoing") < 150 || count("inland") < 70 || holders.length < 30 || items("holders") < 10 || items("providers") < 16 || new Set(providers.map(({ id }) => id)).size !== providers.length || providers.some((provider) => Object.values(provider.benefits).some(({ en }) => !en.length)))
  throw new Error("The lists look incomplete. Nothing was changed.");
console.log(`${providers.length} providers: ${count("seagoing")} seagoing, ${count("inland")} inland, ${count("seagoing") + count("inland") - providers.length} on both lists`);
console.log(`${holders.length} certificate holders; ${items("holders")} benefits for holders and ${items("providers")} for providers`);
const without = (field) => providers.filter((provider) => !provider[field]?.length).map(({ name }) => name);
for (const field of ["country", "logo", "address", "website"]) if (without(field).length) console.log(`Without ${field}: ${without(field).join("; ")}`);

if (check) {
  console.log(`\nChecked; nothing was changed.`);
  if (process.argv.includes("--print")) console.log(JSON.stringify({ providers, holders, benefits }));
} else {
  mkdirSync(logoDir, { recursive: true });
  const known = existsSync(output) ? JSON.parse(readFileSync(output, "utf8")) : { providers: [], holders: [] };
  const old = new Map([...known.providers, ...known.holders].map(({ id, logo }) => [id, logo]));
  const queue = [...providers, ...holders];
  const missing = [];
  // Four at a time: the server drops connections when it is asked for more.
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let entry; (entry = queue.pop()); ) {
        const url = entry.logo;
        delete entry.logo;
        const file = `${entry.id}.webp`;
        if (noLogos) {
          if (old.get(entry.id)) entry.logo = old.get(entry.id);
          continue;
        }
        if (!url) continue;
        try {
          // The page shows a small copy ("-300x83"); the original is sharper.
          const picture = await load(url.replace(/-\d+x\d+(\.\w+)$/, "$1")).catch(() => load(url));
          const { data, info } = await sharp(picture).trim().resize({ width: 320, height: 200, fit: "inside", withoutEnlargement: true }).webp({ quality: 86 }).toBuffer({ resolveWithObject: true });
          writeFileSync(new URL(file, logoDir), data);
          entry.logo = { src: `/images/logos/${file}`, width: info.width, height: info.height };
        } catch (error) {
          missing.push(`${entry.name} (${error.message})`);
        }
      }
    }),
  );
  if (!noLogos) {
    for (const file of readdirSync(logoDir)) if (file.endsWith(".webp") && !unique.has(file.slice(0, -5))) rmSync(fileURLToPath(new URL(file, logoDir)));
    if (missing.length) console.log(`No logo: ${missing.join("; ")}`);
  }
  const list = (entries) => `[\n${entries.map((entry) => JSON.stringify(entry)).join(",\n")}\n]`;
  writeFileSync(output, `{\n"updated": "${new Date().toISOString().slice(0, 10)}",\n"providers": ${list(providers)},\n"holders": ${list(holders)},\n"benefits": ${JSON.stringify(benefits, null, 1)}\n}\n`);
  console.log("\nImported.");
}
