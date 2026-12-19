import type { DocumentRef } from "@/types/content";

/**
 * Central document library. Each document is defined once and shown on every page that needs it
 * (feedback 3: "managed centrally and displayed across multiple pages without duplicate uploads").
 * `href` stays empty until Green Award supplies the file.
 */
export const documents: DocumentRef[] = [
  { id: "sea-requirements", title: "Sea-Going requirements", kind: "requirements", sector: "seagoing", version: "Version 2025", format: "PDF" },
  { id: "sea-tariffs", title: "Sea-Going tariffs", kind: "tariffs", sector: "seagoing", version: "2026", format: "PDF" },
  { id: "sea-application", title: "Application: seagoing ship", kind: "form", sector: "seagoing", version: "Online", format: "Online form" },
  { id: "inn-requirements", title: "Inland Navigation requirements", kind: "requirements", sector: "inland", programme: "inland-navigation", version: "2026", format: "PDF" },
  { id: "inn-tariffs", title: "Inland Navigation tariffs", kind: "tariffs", sector: "inland", programme: "inland-navigation", version: "2026", format: "PDF" },
  { id: "inn-application", title: "Application: inland vessel", kind: "form", sector: "inland", programme: "inland-navigation", version: "Online", format: "Online form" },
  { id: "rcv-requirements", title: "River Cruise Vessels requirements", kind: "requirements", sector: "inland", programme: "river-cruise-vessels", version: "2026", format: "PDF" },
  { id: "rcv-tariffs", title: "River Cruise Vessels tariffs", kind: "tariffs", sector: "inland", programme: "river-cruise-vessels", version: "2026", format: "PDF" },
  { id: "rct-requirements", title: "River Cruise Terminals requirements", kind: "requirements", sector: "inland", programme: "river-cruise-terminals", version: "2026", format: "PDF" },
  { id: "rct-tariffs", title: "River Cruise Terminals tariffs", kind: "tariffs", sector: "inland", programme: "river-cruise-terminals", version: "2026", format: "PDF" },
];
