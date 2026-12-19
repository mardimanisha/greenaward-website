import type { Provider, ProviderKind, Sector } from "@/types/content";

/** Pure filtering for the Incentive Provider Directory. */

export interface ProviderFilter {
  sector: Exclude<Sector, "general"> | "all";
  kind: ProviderKind | "all";
  country: string;
  query: string;
}

export function filterProviders(providers: Provider[], { sector, kind, country, query }: ProviderFilter): Provider[] {
  const q = query.trim().toLowerCase();
  return providers
    .filter(
      (provider) =>
        (sector === "all" || provider.sectors.includes(sector)) &&
        (kind === "all" || provider.kind === kind) &&
        (country === "all" || provider.country === country) &&
        (!q || `${provider.name} ${provider.category} ${provider.country ?? ""} ${provider.location?.label ?? ""}`.toLowerCase().includes(q)),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function providerCountries(providers: Provider[]): string[] {
  return [...new Set(providers.map((p) => p.country).filter((c): c is string => !!c))].sort();
}
