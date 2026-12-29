/**
 * Refreshes src/content/certified.json from the public lists on greenaward.org.
 *
 *   npm run ships:update
 *
 * Every ship and vessel is taken over as published. One exception: where the certificate holder is
 * a private person rather than a company, the name is left out and the site shows "Private owner".
 */
import { writeFileSync } from "node:fs";

const lists = {
  seagoing: "https://greenaward.org/sea-shipping/certificate-holders-ships/list-of-certified-ships/",
  inland: "https://greenaward.org/inland-shipping/certified-ships/",
};

/** The lists use lower-case names (seagoing) and Dutch abbreviations (inland). */
const types = {
  "oil tanker": "Oil tanker",
  "oil/chemical tanker": "Oil/chemical tanker",
  "chemical tanker": "Chemical tanker",
  "lng carrier": "LNG carrier",
  "lpg carrier": "LPG carrier",
  "dry bulk carrier": "Bulk carrier",
  "container carrier": "Container carrier",
  "ro-ro cargo ship": "Ro-ro cargo ship",
  "offshore supply ship": "Offshore supply ship",
  "mts.": "Motor tanker",
  "ms.": "Dry cargo vessel",
  "rcr.": "River cruise vessel",
  "mcs.": "Container vessel",
  "mbs.": "Hopper vessel",
  "dbk.": "Push barge",
  "dbt.": "Tank barge",
  "ips.": "Passenger vessel",
  "rvb.": "Passenger vessel",
  "slb.": "Tug",
  "--": "Other",
};
const labels = {
  "CO2 Level 1": "CO₂ Level 1",
  "CO2 Level 2": "CO₂ Level 2",
  CH4: "CH₄",
  "Platinum - Prop": "Platinum: Propulsion",
  Ops: "Platinum: Operations",
};

/** Legal forms and trade words. A holder without any of these is treated as a private person. */
const company =
  /(?<!\p{L})(b\.?\s?v\.?(b\.?a\.?)?|n\.?\s?v\.?|gmbh|a\.?g\.?|v\.?\s?o\.?\s?f\.?|c\.?\s?v\.?|f\.?\s?v\.?|s\.?\s?[aà]\.?(\s?r\.?\s?l\.?)?|s\.?p\.?a\.?|s\.?c\.?a\.?|sasu?|snc|eurl|sprl|srl|ug|ltd|limited|inc|lda|kg|ohg|gbr|e\.?k\.?|bm|nl|svb|fa|firma|stichting|gemeente|group|management|marine|nautic|navigation|maatschap|partnership|cruises?|shipping|barging|holding|co)(?![\p{L}])|scheep|schiff|schipp|vaart|fahrt|rederij|reederei|transport|tank|tanker|trans|maritie|maritim|dienst|shipmanagement|bedrijf|cruise|materieel|bunker|handel|logisti|water/iu;
const isPerson = (holder) => {
  const name = holder.replace(/(^|[\s/])m\.?\/?t?\.?s\.?(?=\s)/gi, " ").trim();
  // Capitals such as "MCB" or "K&O" are company initials, not a first name.
  return name.split(/\s+/).length > 1 && !company.test(name) && !/(?<![\p{L}.])\p{Lu}{3,}(?!\p{L})|\p{Lu}&\p{Lu}/u.test(name);
};

const entities = { amp: "&", quot: '"', lt: "<", gt: ">", nbsp: " ", "#039": "'" };
const text = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|quot|lt|gt|nbsp|#039);/g, (_, name) => entities[name])
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\u0096/g, "–")
    .replace(/\s+/g, " ")
    .trim();

async function read(sector) {
  const response = await fetch(lists[sector]);
  if (!response.ok) throw new Error(`${lists[sector]}: HTTP ${response.status}`);
  const rows = (await response.text()).match(/<tr>.*?<\/tr>/gs).slice(1);
  return rows.map((row) => {
    const cells = Object.fromEntries([...row.matchAll(/<td[^>]*data-label="([^"]*)"[^>]*>(.*?)(?=<td|<\/tr>)/gs)].map(([, key, value]) => [key.split(" (")[0], text(value)]));
    const type = types[cells["Ship type"].toLowerCase()];
    if (!type) throw new Error(`Unknown ship type "${cells["Ship type"]}" (${cells["Ship name"]})`);
    const found = (cells["GHG label"] || cells.Label || "").split(/[;/]/).map((label) => label.replace("*", "").trim()).filter(Boolean);
    for (const label of found) if (!labels[label]) throw new Error(`Unknown label "${label}" (${cells["Ship name"]})`);
    const [day, month, year] = cells["Expiry date"].split("/");
    const holder = cells["Certificate holder"];
    return {
      sector,
      name: cells["Ship name"],
      number: cells.IMO,
      type,
      ...(cells.Level && { level: cells.Level.toLowerCase() }),
      ...(found.length && { labels: found.map((label) => labels[label]) }),
      expires: `${year}-${month}-${day}`,
      holder: isPerson(holder) ? "" : holder,
      ...(process.argv.includes("--review") && isPerson(holder) && { hidden: holder }),
    };
  });
}

const ships = (await Promise.all(Object.keys(lists).map(read))).flat().sort((a, b) => a.name.localeCompare(b.name, "en"));
if (process.argv.includes("--review")) {
  console.log([...new Set(ships.map((ship) => ship.hidden).filter(Boolean))].join("\n"));
} else {
  const count = (sector) => ships.filter((ship) => ship.sector === sector).length;
  if (count("seagoing") < 100 || count("inland") < 1000) throw new Error("The lists are much shorter than expected; nothing was changed.");
  const file = new URL("../src/content/certified.json", import.meta.url);
  writeFileSync(file, `{\n"updated": "${new Date().toISOString().slice(0, 10)}",\n"ships": [\n${ships.map((ship) => JSON.stringify(ship)).join(",\n")}\n]\n}\n`);
  console.log(`${count("seagoing")} seagoing ships and ${count("inland")} inland vessels, ${ships.filter((ship) => !ship.holder).length} with a private owner.`);
}
