import type { MapArea, Provider, ProviderCriterion } from "@/types/content";

/** What an incentive applies to: ship types for Seagoing, certificate levels for Inland. */
const mainTypes: ProviderCriterion[] = ["bulk", "chemical", "container", "lng", "lpg", "oil"];
const allTypes: ProviderCriterion[] = [...mainTypes, "roro", "offshore"];
const liquidBulk: ProviderCriterion[] = ["chemical", "lng", "lpg", "oil"];
const allLevels: ProviderCriterion[] = ["bronze", "silver", "gold", "platinum"];

/**
 * Incentive Provider Directory: a selection of the public lists on greenaward.org (December 2026).
 * `area` places a provider on the network map; without it, the provider appears in the list only.
 */
export const providers: Provider[] = [
  /* ---------- Ports ---------- */
  { id: "port-of-yokohama", name: "Port of Yokohama", kind: "port", category: "Port", country: "Japan", area: "japan", sectors: ["seagoing"], criteria: mainTypes, rate: "15%", incentive: "Port dues", image: { src: "/images/yokohama.jpg", alt: "Port of Yokohama" } },
  { id: "yokkaichi-port", name: "Yokkaichi Port", kind: "port", category: "Port", country: "Japan", area: "japan", sectors: ["seagoing"], criteria: allTypes, rate: "15%", incentive: "Port dues", image: { src: "/images/yokkaichi.jpg", alt: "Yokkaichi Port" } },
  { id: "port-of-kobe", name: "Port of Kobe", kind: "port", category: "Port", country: "Japan", area: "japan", sectors: ["seagoing"], criteria: allTypes, rate: "15%", incentive: "Port dues" },
  { id: "nagoya", name: "Nagoya Port Authority", kind: "port", category: "Port", country: "Japan", area: "japan", sectors: ["seagoing"], criteria: mainTypes, rate: "15%", incentive: "Port dues" },
  { id: "osaka", name: "Port of Osaka", kind: "port", category: "Port", country: "Japan", area: "japan", sectors: ["seagoing"], criteria: mainTypes, rate: "15%", incentive: "Port dues" },
  { id: "kitakyushu", name: "Kitakyushu Seaport", kind: "port", category: "Port", country: "Japan", area: "japan", sectors: ["seagoing"], criteria: ["lng"], rate: "10%", incentive: "Port dues" },
  { id: "rotterdam", name: "Port of Rotterdam", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["seagoing", "inland"], criteria: [...liquidBulk, ...allLevels], incentive: "Port dues" },
  { id: "amsterdam", name: "Port of Amsterdam", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["seagoing", "inland"], criteria: ["bulk", "oil", ...allLevels], rate: "5–20%", incentive: "Port dues" },
  { id: "moerdijk", name: "Port of Moerdijk", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["seagoing", "inland"], criteria: [...liquidBulk, ...allLevels], rate: "15%", incentive: "Port dues" },
  { id: "dordrecht", name: "Port of Dordrecht", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["seagoing", "inland"], criteria: [...liquidBulk, ...allLevels], rate: "15%", incentive: "Port dues" },
  { id: "groningen", name: "Groningen Seaports", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["inland"], criteria: allLevels, rate: "5–20%", incentive: "Port dues" },
  { id: "nijmegen", name: "Port of Nijmegen", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["inland"], criteria: allLevels, rate: "15%", incentive: "Port dues" },
  { id: "utrecht", name: "Port of Utrecht", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["inland"], criteria: allLevels, rate: "30%", incentive: "Port dues" },
  { id: "zwolle", name: "Port of Zwolle", kind: "port", category: "Port", country: "Netherlands", area: "benelux", sectors: ["inland"], criteria: allLevels, rate: "5–20%", incentive: "Port dues" },
  { id: "port-of-antwerp-bruges", name: "Port of Antwerp-Bruges", kind: "port", category: "Port", country: "Belgium", area: "benelux", sectors: ["inland"], criteria: ["gold", "platinum"], rate: "10–15%", incentive: "Port dues" },
  { id: "north-sea-port-ghent", name: "North Sea Port, Ghent", kind: "port", category: "Port", country: "Belgium", area: "benelux", sectors: ["inland"], criteria: allLevels, rate: "10%", incentive: "Port dues" },
  { id: "hamburg", name: "Hamburg Port Authority", kind: "port", category: "Port", country: "Germany", area: "germany", sectors: ["seagoing"], criteria: ["chemical", "lng", "oil"], rate: "3%", incentive: "Port dues" },
  { id: "scylla-dusseldorf", name: "Scylla Shipping, Düsseldorf", kind: "port", category: "River cruise jetty", country: "Germany", area: "germany", sectors: ["inland"], criteria: allLevels, incentive: "Mooring fees" },
  { id: "klaipeda", name: "Klaipeda State Seaport Authority", kind: "port", category: "Port", country: "Lithuania", area: "baltic", sectors: ["seagoing"], criteria: mainTypes, rate: "20%", incentive: "Sanitary dues" },
  { id: "riga", name: "Freeport of Riga", kind: "port", category: "Port", country: "Latvia", area: "baltic", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Canal dues" },
  { id: "lisbon", name: "Port of Lisbon", kind: "port", category: "Port", country: "Portugal", area: "iberia", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Port dues" },
  { id: "sines", name: "Port of Sines", kind: "port", category: "Port", country: "Portugal", area: "iberia", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Port dues" },
  { id: "setubal", name: "Port of Setúbal", kind: "port", category: "Port", country: "Portugal", area: "iberia", sectors: ["seagoing"], criteria: mainTypes, rate: "3%", incentive: "Port dues" },
  { id: "barcelona", name: "Port of Barcelona", kind: "port", category: "Port", country: "Spain", area: "iberia", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Port dues" },
  { id: "gibraltar", name: "Gibraltar Port Authority", kind: "port", category: "Port", country: "Gibraltar", area: "iberia", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Port dues" },
  { id: "elefsina", name: "Port of Elefsina", kind: "port", category: "Port", country: "Greece", area: "greece", sectors: ["seagoing"], criteria: allTypes, rate: "15%", incentive: "Port dues" },
  { id: "thessaloniki", name: "Port of Thessaloniki", kind: "port", category: "Port", country: "Greece", area: "greece", sectors: ["seagoing"], criteria: ["chemical", "container", "lng", "lpg", "oil"], rate: "15%", incentive: "Port dues" },
  { id: "sohar", name: "Sohar Port", kind: "port", category: "Port", country: "Oman", area: "gulf", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Port dues" },
  { id: "ras-laffan", name: "Ras Laffan Port", kind: "port", category: "Port", country: "Qatar", area: "gulf", sectors: ["seagoing"], criteria: ["lng"], rate: "10%", incentive: "Port dues" },
  { id: "durban", name: "Port of Durban", kind: "port", category: "Port", country: "South Africa", area: "south-africa", sectors: ["seagoing"], criteria: ["oil"], rate: "10%", incentive: "Port dues" },
  { id: "cape-town", name: "Port of Cape Town", kind: "port", category: "Port", country: "South Africa", area: "south-africa", sectors: ["seagoing"], criteria: ["oil"], rate: "10%", incentive: "Port dues" },
  { id: "richards-bay", name: "Port of Richards Bay", kind: "port", category: "Port", country: "South Africa", area: "south-africa", sectors: ["seagoing"], criteria: ["oil"], rate: "10%", incentive: "Port dues" },
  { id: "wellington", name: "CentrePort Wellington", kind: "port", category: "Port", country: "New Zealand", area: "new-zealand", sectors: ["seagoing"], criteria: ["bulk", "oil"], rate: "3%", incentive: "Marine services" },
  { id: "nelson", name: "Port Nelson", kind: "port", category: "Port", country: "New Zealand", area: "new-zealand", sectors: ["seagoing"], criteria: ["bulk", "oil"], rate: "5%", incentive: "Marine services" },
  { id: "taranaki", name: "Port Taranaki", kind: "port", category: "Port", country: "New Zealand", area: "new-zealand", sectors: ["seagoing"], criteria: mainTypes, rate: "5%", incentive: "Port dues" },
  { id: "montreal", name: "Port of Montreal", kind: "port", category: "Port", country: "Canada", area: "canada-east", sectors: ["seagoing"], criteria: mainTypes, rate: "10%", incentive: "Port dues" },
  { id: "sept-iles", name: "Port of Sept-Îles", kind: "port", category: "Port", country: "Canada", area: "canada-east", sectors: ["seagoing"], criteria: mainTypes, rate: "10%", incentive: "Port dues" },
  { id: "vancouver", name: "Port of Vancouver", kind: "port", category: "Port", country: "Canada", area: "canada-west", sectors: ["seagoing"], criteria: mainTypes, incentive: "Port dues" },
  { id: "prince-rupert", name: "Prince Rupert Port Authority", kind: "port", category: "Port", country: "Canada", area: "canada-west", sectors: ["seagoing"], criteria: mainTypes, rate: "10%", incentive: "Port dues" },
  { id: "buenos-aires", name: "Port of Buenos Aires", kind: "port", category: "Port", country: "Argentina", area: "argentina", sectors: ["seagoing"], criteria: mainTypes, rate: "10%", incentive: "Port dues" },
  { id: "pecem", name: "Port of Pecém", kind: "port", category: "Port", country: "Brazil", area: "brazil", sectors: ["seagoing"], criteria: mainTypes, rate: "10%", incentive: "Port dues" },

  /* ---------- Service providers ---------- */
  { id: "skaramangas-shipyards", name: "Skaramangas Shipyards", kind: "service", category: "Shipyard", country: "Greece", area: "greece", sectors: ["seagoing"], criteria: allTypes, rate: "5%", incentive: "Products and services", image: { src: "/images/skaramangas.jpg", alt: "Skaramangas Shipyards receives its Green Award plaque" } },
  { id: "transk01-maritime-services", name: "Transk01 Maritime Services", kind: "service", category: "Maritime services", country: "Indonesia", area: "indonesia", sectors: ["seagoing"], criteria: allTypes, rate: "5–10%", incentive: "Agency services", image: { src: "/images/transk01.jpg", alt: "Transk01 Maritime Services team in front of a ship" } },
  { id: "uw-group", name: "UW Group", kind: "service", category: "Maritime services", sectors: ["seagoing"], criteria: allTypes, rate: "5%", incentive: "Products and services", image: { src: "/images/uwgroup.jpg", alt: "UW Group receives its Green Award plaque" } },
  { id: "crossworld-marine", name: "Crossworld Marine", kind: "service", category: "Maritime services", sectors: ["seagoing"], criteria: allTypes, rate: "10%", incentive: "Crew management", image: { src: "/images/crossworld.jpg", alt: "Crossworld Marine receives its Green Award plaque" } },
  { id: "sinoda-shipping-agency", name: "Sinoda Shipping Agency", kind: "service", category: "Shipping agency", sectors: ["seagoing"], criteria: allTypes, rate: "10%", incentive: "Agency services", image: { src: "/images/sinoda.jpg", alt: "Sinoda Shipping Agency representatives" } },
  { id: "mastex-software", name: "Mastex Software", kind: "service", category: "Fleet software", sectors: ["seagoing", "inland"], criteria: [...allTypes, ...allLevels], incentive: "Products and services" },
  { id: "hjs-emission-technology", name: "HJS Emission Technology", kind: "service", category: "Emission technology", sectors: ["inland"], criteria: allLevels, rate: "10%", incentive: "Products and services" },
  { id: "dex-oil", name: "DEX Oil", kind: "service", category: "Fuel supplier", sectors: ["inland"], criteria: allLevels, incentive: "Products and services" },
  { id: "stolt-tankers", name: "Stolt Tankers", kind: "service", category: "Shipping company", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
  { id: "nautica-binnenscheepvaart", name: "Nautica Binnenscheepvaart", kind: "service", category: "Inland shipping", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
  { id: "reederei-jaegers", name: "Reederei Jaegers", kind: "service", category: "Shipowner", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
  { id: "ptc", name: "PTC", kind: "service", category: "Charterer", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
  { id: "rapide-bevrachting", name: "Rapide Bevrachting", kind: "service", category: "Chartering", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
  { id: "transmatch", name: "TransMatch", kind: "service", category: "Freight platform", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
  { id: "peterson", name: "Peterson", kind: "service", category: "Logistics", sectors: ["inland"], criteria: allLevels, incentive: "Certification costs reimbursed" },
];

/**
 * Areas on the network map. Providers in one area share one numbered pin, so pins never overlap.
 * `offset` moves the pin away from its true place (joined by a thin line) where the map is crowded.
 */
export const mapAreas: MapArea[] = [
  { id: "canada-west", label: "Western Canada", lat: 51.5, lon: -125, side: "left", offset: { x: 0, y: -8 } },
  { id: "canada-east", label: "Eastern Canada", lat: 47.5, lon: -70, side: "left", offset: { x: 14, y: 22 } },
  { id: "brazil", label: "Brazil", lat: -3.5, lon: -38.8, side: "right" },
  { id: "argentina", label: "Argentina", lat: -34.6, lon: -58.4, side: "right" },
  { id: "benelux", label: "Netherlands & Belgium", lat: 51.9, lon: 4.9, side: "left", offset: { x: -40, y: -46 } },
  { id: "iberia", label: "Iberia", lat: 39.5, lon: -6, side: "left", offset: { x: -26, y: 4 } },
  { id: "germany", label: "Germany", lat: 52.8, lon: 9, side: "right", offset: { x: 22, y: -52 } },
  { id: "baltic", label: "Baltic states", lat: 56.4, lon: 22.5, side: "right", offset: { x: 46, y: -10 } },
  { id: "greece", label: "Greece", lat: 38.8, lon: 23.3, side: "right", offset: { x: 34, y: -6 } },
  { id: "gulf", label: "Gulf", lat: 25, lon: 54, side: "right" },
  { id: "south-africa", label: "South Africa", lat: -31, lon: 26, side: "right" },
  { id: "indonesia", label: "Indonesia", lat: -6.1, lon: 106.9, side: "left" },
  { id: "japan", label: "Japan", lat: 35, lon: 136.5, side: "right" },
  { id: "new-zealand", label: "New Zealand", lat: -41, lon: 174, side: "left" },
];

/** Green Award's own office, shown on network maps. */
export const headquarters: MapArea = { id: "hq", label: "Rotterdam office", lat: 51.91, lon: 4.47, side: "left", offset: { x: -40, y: -8 } };
