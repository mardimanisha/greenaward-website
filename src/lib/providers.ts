import type { Provider, ProviderCriterion, ProviderKind, Sector } from "@/types/content";

/** Pure filtering for the Incentive Provider Directory. */

export interface ProviderFilter {
  sector: Exclude<Sector, "general"> | "all";
  kind: ProviderKind | "all";
  country: string;
  /** Ship type (Seagoing) or certificate level (Inland) the incentive applies to */
  criterion: ProviderCriterion | "all";
  query: string;
}

export const noFilter: ProviderFilter = { sector: "all", kind: "all", country: "all", criterion: "all", query: "" };

/** English labels; translate them for display. */
export const criterionLabels: Record<ProviderCriterion, string> = {
  bulk: "Bulk carriers",
  chemical: "Chemical tankers",
  container: "Container carriers",
  lng: "LNG carriers",
  lpg: "LPG carriers",
  oil: "Oil tankers",
  roro: "Ro-ro cargo ships",
  offshore: "Offshore supply ships",
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum Label",
};

export const sectorCriteria: Record<Exclude<Sector, "general">, ProviderCriterion[]> = {
  seagoing: ["bulk", "chemical", "container", "lng", "lpg", "oil", "roro", "offshore"],
  inland: ["bronze", "silver", "gold", "platinum"],
};

export function filterProviders(providers: Provider[], { sector, kind, country, criterion, query }: ProviderFilter): Provider[] {
  const q = query.trim().toLowerCase();
  return providers
    .filter(
      (provider) =>
        (sector === "all" || provider.sectors.includes(sector)) &&
        (kind === "all" || provider.kind === kind) &&
        (country === "all" || provider.country === country) &&
        (criterion === "all" || provider.criteria.includes(criterion) || provider.criteria.length === 0) &&
        (!q || `${provider.name} ${provider.country ?? ""} ${provider.benefits.flatMap(({ items }) => items).join(" ")}`.toLowerCase().includes(q)),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function providerCountries(providers: Provider[]): string[] {
  return [...new Set(providers.map((p) => p.country).filter((c): c is string => !!c))].sort((a, b) => a.localeCompare(b));
}

/** Number of providers per map area. */
export function countByArea(providers: Provider[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const { area } of providers) if (area) counts[area] = (counts[area] ?? 0) + 1;
  return counts;
}
