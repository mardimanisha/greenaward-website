import type { Provider } from "@/types/content";

/**
 * Incentive Provider Directory.
 * Names and categories come from the shared designs. Locations are only set where they are known;
 * Green Award completes the rest in the CMS, and the map picks them up automatically.
 */
export const providers: Provider[] = [
  {
    id: "port-of-yokohama",
    name: "Port of Yokohama",
    kind: "port",
    category: "Port",
    country: "Japan",
    sectors: ["seagoing"],
    incentive: "Port-due reduction",
    image: { src: "/images/yokohama.jpg", alt: "Port of Yokohama" },
    location: { lat: 35.45, lon: 139.65, label: "Yokohama" },
  },
  {
    id: "yokkaichi-port",
    name: "Yokkaichi Port",
    kind: "port",
    category: "Port",
    country: "Japan",
    sectors: ["seagoing"],
    incentive: "Port-due reduction",
    image: { src: "/images/yokkaichi.jpg", alt: "Yokkaichi Port" },
    location: { lat: 34.96, lon: 136.62, label: "Yokkaichi" },
  },
  {
    id: "port-of-antwerp-bruges",
    name: "Port of Antwerp-Bruges",
    kind: "port",
    category: "Port",
    country: "Belgium",
    sectors: ["inland"],
    incentive: "Port-due reduction",
    location: { lat: 51.26, lon: 4.4, label: "Antwerp-Bruges" },
  },
  {
    id: "skaramangas-shipyards",
    name: "Skaramangas Shipyards",
    kind: "service",
    category: "Shipyard",
    country: "Greece",
    sectors: ["seagoing"],
    note: "Incentive provider since December 2025",
    image: { src: "/images/skaramangas.jpg", alt: "Skaramangas Shipyards receives its Green Award plaque" },
    location: { lat: 38.02, lon: 23.58, label: "Skaramangas" },
  },
  {
    id: "transk01-maritime-services",
    name: "Transk01 Maritime Services",
    kind: "service",
    category: "Maritime services",
    country: "Indonesia",
    sectors: ["seagoing"],
    note: "First incentive provider in Indonesia",
    location: { lat: -6.1, lon: 106.88, label: "Indonesia" },
  },
  { id: "uw-group", name: "UW Group", kind: "service", category: "Service provider", sectors: ["seagoing"], note: "Incentive provider since December 2025", image: { src: "/images/uwgroup.jpg", alt: "UW Group receives its Green Award plaque" } },
  { id: "crossworld-marine", name: "Crossworld Marine", kind: "service", category: "Crew management", sectors: ["seagoing"], note: "Supports sustainable crew management", image: { src: "/images/crossworld.jpg", alt: "Crossworld Marine receives its Green Award plaque" } },
  { id: "sinoda-shipping-agency", name: "Sinoda Shipping Agency", kind: "service", category: "Shipping agency", sectors: ["seagoing"], note: "Joined in November 2026", image: { src: "/images/sinoda.jpg", alt: "Sinoda Shipping Agency representatives" } },
  { id: "stolt-tankers", name: "Stolt Tankers", kind: "service", category: "Shipping company", sectors: ["inland"] },
  { id: "dex-oil", name: "DEX Oil", kind: "service", category: "Fuel supplier", sectors: ["inland"] },
  { id: "nautica-binnenscheepvaart", name: "Nautica Binnenscheepvaart", kind: "service", category: "Inland shipping", sectors: ["inland"] },
  { id: "rederij-jaegers", name: "Rederij Jaegers", kind: "service", category: "Shipowner", sectors: ["inland"] },
  { id: "mastex-software", name: "Mastex Software", kind: "service", category: "Fleet software", sectors: ["inland"] },
  { id: "ptc", name: "PTC", kind: "service", category: "Charterer", sectors: ["inland"] },
  { id: "rapide-bevrachting", name: "Rapide Bevrachting", kind: "service", category: "Chartering", sectors: ["inland"] },
  { id: "hjs-emission-technology", name: "HJS Emission Technology", kind: "service", category: "Emission technology", sectors: ["inland"] },
  { id: "transmatch", name: "TransMatch", kind: "service", category: "Freight platform", sectors: ["inland"] },
  { id: "peterson", name: "Peterson", kind: "service", category: "Logistics", sectors: ["inland"] },
];

/** Green Award's own office, shown on network maps. */
export const headquarters = { lat: 51.91, lon: 4.47, label: "Green Award, Rotterdam" };
