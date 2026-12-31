import data from "@/content/downloads.json" with { type: "json" };
import type { Locale } from "@/i18n/config";
import type { Download } from "@/types/content";

export type InlandDocuments = Record<"requirements" | "guide" | "tariffs", Download>;

/**
 * Green Award's public documents, with their own titles. Refresh with `npm run downloads:update`, which also
 * copies the files to public/documents; do not edit the JSON by hand.
 */
export const downloads = data as {
  updated: string;
  seagoing: { general: Download[]; ships: { name: string; version: string; requirements: Download; office: Download; ship: Download }[] };
  /** By programme slug */
  inland: Record<string, { version: string; files: Record<Locale, InlandDocuments> }>;
  infosheet: Download;
  letters: Record<Locale, Download>;
};
