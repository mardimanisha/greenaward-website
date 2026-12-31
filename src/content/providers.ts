import type { ProviderRecord } from "@/content/directory";
import type { MapArea } from "@/types/content";

/** Map area of each country with incentive providers. Canada has two areas. */
const countryAreas: Record<string, string> = {
  AR: "argentina", AU: "australia", BE: "benelux", BR: "brazil", CN: "china", CY: "greece", DE: "germany", DK: "nordics", ES: "iberia", FR: "france", GB: "uk", GI: "iberia", GR: "greece",
  ID: "indonesia", IN: "india", JP: "japan", KR: "korea", LT: "baltic", LV: "baltic", NL: "benelux", NO: "nordics", NZ: "new-zealand", OM: "gulf", PH: "philippines", PT: "iberia", QA: "gulf",
  SG: "singapore", US: "usa", ZA: "south-africa",
};

export function areaOf({ country, position }: Pick<ProviderRecord, "country" | "position">): string | undefined {
  if (country === "CA") return position && position[1] < -100 ? "canada-west" : "canada-east";
  return country && countryAreas[country];
}

/**
 * Areas on the network map. Providers in one area share one numbered pin, so pins never overlap.
 * `offset` moves the pin away from its true place (joined by a thin line) where the map is crowded.
 */
export const mapAreas: MapArea[] = [
  { id: "canada-west", label: "Western Canada", lat: 51.5, lon: -125, side: "left", offset: { x: 0, y: -17 } },
  { id: "canada-east", label: "Eastern Canada", lat: 47.5, lon: -70, side: "left", offset: { x: 0, y: 1 } },
  { id: "brazil", label: "Brazil", lat: -3.5, lon: -38.8, side: "right" },
  { id: "argentina", label: "Argentina", lat: -34.6, lon: -58.4, side: "right" },
  { id: "benelux", label: "Netherlands & Belgium", lat: 51.9, lon: 4.9, side: "left", offset: { x: -6, y: -83 } },
  { id: "iberia", label: "Iberia", lat: 39.5, lon: -6, side: "left", offset: { x: -43, y: 38 } },
  { id: "germany", label: "Germany", lat: 52.8, lon: 9, side: "right", offset: { x: 46, y: -50 } },
  { id: "baltic", label: "Baltic states", lat: 56.4, lon: 22.5, side: "right", offset: { x: 46, y: -10 } },
  { id: "greece", label: "Greece & Cyprus", lat: 38.8, lon: 23.3, side: "right", offset: { x: 34, y: -6 } },
  { id: "gulf", label: "Gulf", lat: 25, lon: 54, side: "left" },
  { id: "south-africa", label: "South Africa", lat: -31, lon: 26, side: "right" },
  { id: "indonesia", label: "Indonesia", lat: -6.1, lon: 106.9, side: "left", offset: { x: 0, y: 2 } },
  { id: "japan", label: "Japan", lat: 35, lon: 136.5, side: "right" },
  { id: "uk", label: "United Kingdom", lat: 53, lon: -1.5, side: "left", offset: { x: -15, y: -50 } },
  { id: "nordics", label: "Norway & Denmark", lat: 59.5, lon: 8.5, side: "right", offset: { x: 22, y: -63 } },
  { id: "france", label: "France", lat: 46.5, lon: 2.5, side: "left", offset: { x: -10, y: 5 } },
  { id: "usa", label: "United States", lat: 38, lon: -92, side: "left" },
  { id: "india", label: "India", lat: 20, lon: 77, side: "right" },
  { id: "singapore", label: "Singapore", lat: 1.35, lon: 103.8, side: "left", offset: { x: 0, y: -6 } },
  { id: "philippines", label: "Philippines", lat: 14.6, lon: 121, side: "right" },
  { id: "china", label: "China", lat: 31.2, lon: 118, side: "left" },
  { id: "korea", label: "South Korea", lat: 36.5, lon: 127.8, side: "right", offset: { x: 28, y: -25 } },
  { id: "australia", label: "Australia", lat: -27, lon: 140, side: "left" },
  { id: "new-zealand", label: "New Zealand", lat: -41, lon: 174, side: "left" },
];

/** Green Award's own office, shown on network maps. */
export const headquarters: MapArea = { id: "hq", label: "Rotterdam office", lat: 51.91, lon: 4.47, side: "left", offset: { x: -32, y: -25 } };
