import type { CertifiedShip } from "@/types/content";

/**
 * Sample rows for the certified ships and vessels list, copied from the public lists on
 * greenaward.org (December 2026). Inland rows are limited to vessels held by companies.
 */
export const certifiedShips: CertifiedShip[] = [
  { sector: "seagoing", name: "ALTHEA", number: "9930117", type: "Oil tanker", certificate: "2026021", expires: "2029-11-21", holder: "Chandris (Hellas) Inc." },
  { sector: "seagoing", name: "AL ZORE", number: "9981386", type: "LNG carrier", certificate: "2026027", expires: "2029-08-10", holder: "Knutsen OAS Shipping AS", labels: ["CO₂ Level 1", "CH₄"] },
  { sector: "seagoing", name: "APOLLON LEADER", number: "9402706", type: "Ro-ro cargo ship", certificate: "2022210", expires: "2029-03-17", holder: "NYK Bulkship Partners Co., Ltd." },
  { sector: "seagoing", name: "BARZAN", number: "9981403", type: "LNG carrier", certificate: "2026054", expires: "2029-11-23", holder: "Knutsen OAS Shipping AS" },
  { sector: "seagoing", name: "CALLUNA GAS", number: "9914058", type: "LPG carrier", certificate: "2022096", expires: "2028-11-08", holder: "Iino Marine Service Co. Ltd", labels: ["CO₂ Level 1"] },
  { sector: "seagoing", name: "CHEMICAL RANGER", number: "9940746", type: "Oil/chemical tanker", certificate: "2023116", expires: "2029-08-21", holder: "Fleet Management Limited" },
  { sector: "seagoing", name: "CRYSTAL TRINITY", number: "9906269", type: "LPG carrier", certificate: "2022119", expires: "2029-02-22", holder: "Anglo-Eastern Shipmanagement (Singapore) Pte Ltd", labels: ["CO₂ Level 2"] },
  { sector: "seagoing", name: "OSLO TS", number: "9737383", type: "Oil tanker", certificate: "2017047", expires: "2029-07-20", holder: "Tsakos Shipping and Trading S.A." },
  { sector: "seagoing", name: "SANTA ISABEL", number: "9827372", type: "Bulk carrier", certificate: "2022173", expires: "2029-03-11", holder: "NYK Bulkship Partners Co., Ltd." },
  { sector: "seagoing", name: "SPAR MAIA", number: "1015155", type: "Bulk carrier", certificate: "2025050", expires: "2028-06-09", holder: "Fleet Management Limited" },
  { sector: "seagoing", name: "TOSCA", number: "9870678", type: "Oil/chemical tanker", certificate: "2023131", expires: "2029-09-26", holder: "GEFO Shipping Group", labels: ["CO₂ Level 1"] },
  { sector: "seagoing", name: "UMM GHUWAILINA", number: "9953250", type: "LNG carrier", certificate: "2025096", expires: "2029-12-19", holder: "MOL Global Ship Management Pte. Ltd." },
  { sector: "inland", name: "AMADEUS AUREA", number: "2340940", type: "River cruise vessel", level: "gold", certificate: "2026064", expires: "2029-05-11", holder: "MAK Kreuzfahrten Betriebs- und Beteiligungs GmbH" },
  { sector: "inland", name: "AQUA IMPULS", number: "2340952", type: "Motor tanker", level: "gold", certificate: "2026050", expires: "2029-04-16", holder: "Aqua Impuls Shipping AG" },
  { sector: "inland", name: "EILTANK 253", number: "4814170", type: "Motor tanker", level: "gold", certificate: "2021192A", expires: "2029-12-09", holder: "Reederei Jaegers GmbH" },
  { sector: "inland", name: "FEDAJA", number: "2318973", type: "Dry cargo vessel", level: "gold", certificate: "2022073A", expires: "2029-11-10", holder: "Riverquest Logistics B.V." },
  { sector: "inland", name: "LOUISIANA", number: "2325388", type: "Container vessel", level: "bronze", certificate: "2026119", expires: "2029-10-21", holder: "Redwood Shipping AG" },
  { sector: "inland", name: "NEBRASKA", number: "2329683", type: "Container vessel", level: "silver", certificate: "2017096B", expires: "2029-10-26", holder: "Redwood Shipping AG" },
  { sector: "inland", name: "RPA 8", number: "2337502", type: "Other", level: "gold", labels: ["Platinum: Propulsion"], certificate: "2017106B", expires: "2029-12-17", holder: "Havenbedrijf Rotterdam N.V." },
  { sector: "inland", name: "VASCO DA GAMA", number: "2341310", type: "Motor tanker", level: "gold", certificate: "2026151", expires: "2029-12-17", holder: "GEFO Gesellschaft für Oeltransporte mbH" },
  { sector: "inland", name: "VIKING HAKI", number: "7002271", type: "River cruise vessel", level: "gold", certificate: "2026141", expires: "2029-11-09", holder: "Viking Cruises AG" },
  { sector: "inland", name: "VISTANOVA", number: "4804710", type: "River cruise vessel", level: "bronze", certificate: "2021211", expires: "2029-03-25", holder: "Navibelle Cruises GmbH" },
  { sector: "inland", name: "VOLARE", number: "2325325", type: "Dry cargo vessel", level: "gold", certificate: "2026059", expires: "2029-04-28", holder: "Volare Shipping BV" },
  { sector: "inland", name: "WILLIAM WORDSWORTH", number: "7002098", type: "River cruise vessel", level: "silver", certificate: "2026127", expires: "2029-10-30", holder: "Scylla Shipping AG" },
];
