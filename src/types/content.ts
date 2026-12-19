/**
 * Content model for the Green Award website.
 *
 * Every piece of copy, every link and every record lives in `src/content` and is typed here.
 * Components only render these shapes, so the content can later move to a CMS without touching the UI.
 */

import type { IconName } from "@/lib/icons";

export type Sector = "seagoing" | "inland" | "general";

export interface Link {
  label: string;
  href: string;
  description?: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

/* ---------- Navigation ---------- */

export interface NavGroup {
  title: string;
  items: Link[];
}

export interface NavSection {
  id: string;
  label: string;
  href: string;
  intro: { eyebrow: string; title: string; description: string; image: ImageRef };
  groups: NavGroup[];
  footer: { text: string; cta: Link };
}

/* ---------- News & Media ---------- */

export type NewsType = "news" | "press-release" | "insight" | "case-study";

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, e.g. "2026-11-10" */
  date: string;
  type: NewsType;
  sectors: Sector[];
  /** Editorial topic shown as a small label, e.g. "Incentive provider" */
  topic: string;
  image: ImageRef;
  body: string[];
  featured?: boolean;
}

/* ---------- Incentive providers ---------- */

export type ProviderKind = "port" | "service";

export interface Provider {
  id: string;
  name: string;
  kind: ProviderKind;
  /** Short description of the organisation type, e.g. "Shipyard" */
  category: string;
  country?: string;
  sectors: Exclude<Sector, "general">[];
  incentive?: string;
  note?: string;
  image?: ImageRef;
  /** Only set when the location is known; providers without it appear in the list but not on the map. */
  location?: { lat: number; lon: number; label: string };
}

/* ---------- Central document library ---------- */

export type DocumentKind = "requirements" | "tariffs" | "form" | "guide";

export interface DocumentRef {
  id: string;
  title: string;
  kind: DocumentKind;
  sector: Exclude<Sector, "general">;
  /** Inland programme slug the document belongs to, if any */
  programme?: string;
  version: string;
  format: "PDF" | "Online form";
  /** Missing until Green Award supplies the file */
  href?: string;
}

/* ---------- Page building blocks ---------- */

export interface FeatureItem {
  title: string;
  description: string;
  icon?: IconName;
}

export type Block =
  | { type: "rich-text"; id?: string; heading?: string; paragraphs: string[] }
  | { type: "features"; id?: string; heading: string; intro?: string; items: FeatureItem[]; columns?: 2 | 3 | 4 }
  | { type: "chips"; id?: string; heading: string; intro?: string; items: { label: string; detail: string }[] }
  | { type: "steps"; id?: string; heading: string; intro?: string; steps: { title: string; description: string; owner?: string }[]; cycle?: boolean }
  | { type: "levels"; id?: string; heading: string; intro?: string; levels: { name: string; tag: string; description: string; tone: "bronze" | "silver" | "gold" | "platinum" }[] }
  | { type: "documents"; id?: string; heading: string; intro?: string; sector: Exclude<Sector, "general">; programme?: string; selector?: boolean }
  | { type: "stats"; id?: string; items: { value: string; label: string }[] }
  | { type: "faq"; id?: string; heading: string; items: { question: string; answer: string }[] }
  | { type: "programme-cards"; id?: string; heading: string; intro?: string }
  | { type: "news-feed"; id?: string; heading: string; sector?: Sector; newsType?: NewsType; limit?: number }
  | { type: "provider-map"; id?: string; heading: string; intro?: string; sector?: Exclude<Sector, "general"> }
  | { type: "people"; id?: string; heading: string; intro?: string; people: { name: string; role: string }[] }
  | { type: "cta"; id?: string; title: string; description: string; actions: Link[] };

export type BlockType = Block["type"];

/* ---------- Pages ---------- */

export interface ContentPage {
  /** Absolute path, e.g. "/seagoing/certification-process" */
  path: string;
  section: "seagoing" | "inland" | "incentive-providers" | "organisation";
  title: string;
  eyebrow: string;
  summary: string;
  heroImage?: ImageRef;
  blocks: Block[];
}

export interface Programme {
  slug: string;
  name: string;
  summary: string;
  audience: string;
  image: ImageRef;
  blocks: Block[];
}
