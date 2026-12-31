/**
 * Content model for the Green Award website.
 *
 * Every piece of copy, every link and every record lives in `src/content` and is typed here.
 * Components only render these shapes, so the content can later move to a CMS without touching the UI.
 */

import type { OrganisationText } from "@/content/organisation";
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
  /** "contain" for logos and illustrations that must not be cropped */
  fit?: "contain";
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
  /** Short summary, shown until the complete text has been imported from `source`. */
  body: string[];
  /** The original article on greenaward.org */
  source: string;
}

/* ---------- Incentive providers ---------- */

export type ProviderKind = "port" | "service";

/** Seagoing ship types and Inland certificate levels an incentive can apply to. */
export type ProviderCriterion = "bulk" | "chemical" | "container" | "lng" | "lpg" | "oil" | "roro" | "offshore" | "bronze" | "silver" | "gold" | "platinum";

export interface Logo {
  src: string;
  width: number;
  height: number;
}

export interface Provider {
  id: string;
  name: string;
  kind: ProviderKind;
  /** Name of the country in the visitor's language */
  country?: string;
  sectors: Exclude<Sector, "general">[];
  /** Ship types and levels the incentive applies to; empty when Green Award does not say */
  criteria: ProviderCriterion[];
  /** The incentive in Green Award's own words, per sector */
  benefits: { sector: Exclude<Sector, "general">; lang: string; items: string[] }[];
  address: string[];
  phone: string[];
  website?: string;
  logo?: Logo;
  /** Map area (see `mapAreas`) */
  area?: string;
}

/** A list of benefits from greenaward.org; items may contain <strong>. */
export interface Benefits {
  heading: string;
  intro: string[];
  groups: { heading: string; items: string[] }[];
}

export interface MapArea {
  id: string;
  label: string;
  lat: number;
  lon: number;
  /** Side of the pin the label sits on */
  side: "left" | "right";
  /** Moves the pin, in map units, away from a crowded spot */
  offset?: { x: number; y: number };
}

/* ---------- Certified ships and vessels ---------- */

export interface CertifiedShip {
  sector: Exclude<Sector, "general">;
  name: string;
  /** IMO number (seagoing) or ENI number (inland) */
  number: string;
  type: string;
  /** Inland certificate level */
  level?: "bronze" | "silver" | "gold";
  /** GHG labels (seagoing) or Platinum Labels (inland) */
  labels?: string[];
  /** ISO date */
  expires: string;
  /** Empty when the holder is a private person */
  holder: string;
}

/* ---------- Application forms ---------- */

export interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "number" | "date" | "textarea" | "select" | "radio" | "checkboxes";
  required?: boolean;
  /** Half width on larger screens */
  half?: boolean;
  hint?: string;
  /** Height of a textarea, 5 lines by default */
  rows?: number;
  pattern?: string;
  options?: { id: string; label: string }[];
  /** Only shown for these values of the form's "programme" field */
  onlyFor?: string[];
}

export interface ApplicationForm {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: ImageRef;
  /** The form or address in use today, offered while this website is a preview */
  currentHref: string;
  /** What happens after sending */
  next: string[];
  steps: { title: string; fields: FormField[] }[];
}

export interface CertificateHolder {
  id: string;
  name: string;
  website?: string;
  logo?: Logo;
  /** Number of ships in the list of certified ships */
  ships: number;
}

/* ---------- Documents ---------- */

export interface Download {
  /** As on greenaward.org */
  title: string;
  format: string;
  /** Missing until the file has been imported */
  href?: string;
  /** In bytes */
  size?: number;
}

/* ---------- Page building blocks ---------- */

export interface FeatureItem {
  title: string;
  description: string;
  icon?: IconName;
  /** Makes the whole card a link */
  href?: string;
}

export type Block =
  | { type: "rich-text"; id?: string; heading?: string; paragraphs: string[] }
  /** Text imported from greenaward.org, in the language it was published in */
  | { type: "html"; id?: string; heading: string; html: string; lang: string }
  | { type: "features"; id?: string; heading: string; intro?: string; items: FeatureItem[]; columns?: 2 | 3 | 4 }
  | { type: "chips"; id?: string; heading: string; intro?: string; items: { label: string; detail: string }[] }
  | { type: "steps"; id?: string; heading: string; intro?: string; steps: { title: string; description: string; owner?: string }[]; cycle?: boolean }
  | { type: "levels"; id?: string; heading: string; intro?: string; levels: { name: string; tag: string; description: string; tone: "bronze" | "silver" | "gold" | "platinum" }[] }
  | { type: "documents"; id?: string; heading: string; intro?: string; sector: Exclude<Sector, "general">; programme?: string }
  /** The GHG infosheet or the letter about CO₂ registration */
  | { type: "download"; id?: string; heading: string; source: "infosheet" | "letters" }
  /** Green Award's own list of benefits for certificate holders or incentive providers */
  | { type: "benefits"; id?: string; heading: string; source: "holders" | "providers" }
  | { type: "stats"; id?: string; heading?: string; items: { value: string; label: string }[] }
  | { type: "timeline"; id?: string; heading: string; intro?: string; events: { year: string; title: string; description: string }[] }
  | { type: "faq"; id?: string; heading: string; items: { question: string; answer: string }[] }
  | { type: "programme-cards"; id?: string; heading: string; intro?: string }
  | { type: "news-feed"; id?: string; heading: string; sector?: Sector; newsType?: NewsType; limit?: number }
  | { type: "provider-map"; id?: string; heading: string; intro?: string; sector?: Exclude<Sector, "general"> }
  /** Text of a greenaward.org page about the organisation; becomes one html block per heading, or a single one under `heading` */
  | { type: "organisation-text"; id: string; heading?: string; source: OrganisationText }
  /** The three governing boards with their members, from content/boards.ts */
  | { type: "boards"; id?: string }
  | { type: "people"; id?: string; heading: string; intro?: string; people: { name: string; role: string; photo?: { src: string } }[] }
  | { type: "cta"; id?: string; title: string; description: string; actions: Link[]; apply?: { label: string; email: string; subject: string } };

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
