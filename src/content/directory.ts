import data from "@/content/directory.json" with { type: "json" };
import type { Locale } from "@/i18n/config";
import type { Benefits, Logo, Provider } from "@/types/content";

/** A provider as published on greenaward.org: the country as a code, the benefits per language. */
export interface ProviderRecord extends Omit<Provider, "country" | "area" | "benefits"> {
  country?: string;
  /** Latitude and longitude */
  position?: [number, number];
  benefits: Partial<Record<Provider["sectors"][number], Partial<Record<Locale, string[]>>>>;
}

/**
 * All incentive providers and certificate holders, and the two lists of benefits, literally from greenaward.org.
 * Refresh with `npm run directory:update`; do not edit the JSON by hand.
 */
export const directory = data as unknown as {
  updated: string;
  providers: ProviderRecord[];
  holders: { id: string; name: string; website?: string; logo?: Logo }[];
  benefits: { holders: Benefits; providers: Benefits };
};
