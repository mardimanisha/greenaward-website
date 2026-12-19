"use client";

import { List, Map as MapIcon, Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { MapLegend, MapPins } from "@/components/map/map-pins";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sectorLabels } from "@/content/news";
import { useI18n } from "@/i18n/client";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { MapPoint } from "@/lib/geo/types";
import { filterProviders, providerCountries, type ProviderFilter } from "@/lib/providers";
import { cn } from "@/lib/utils";
import type { Provider } from "@/types/content";

interface ProviderExplorerProps {
  providers: Provider[];
  /** Projected locations, keyed by provider id (computed on the server). */
  points: MapPoint[];
  /** The server-rendered dotted world map, passed in so map data never ships to the browser. */
  baseMap: React.ReactNode;
  /** Translated legend labels and map name */
  legend: Record<MapPoint["kind"], string>;
  mapLabel: string;
}

const toggleItemClass = "h-9 px-3.5 text-[13.5px] font-semibold data-[state=on]:bg-navy data-[state=on]:text-white";

/** Incentive Provider Directory: map and list views with filters (feedback 2.3). */
export function ProviderExplorer({ providers, points, baseMap, legend, mapLabel }: ProviderExplorerProps) {
  const { t } = useI18n();
  const [view, setView] = useState<"map" | "list">("map");
  const [filter, setFilter] = useState<ProviderFilter>({ sector: "all", kind: "all", country: "all", query: "" });
  const [activeId, setActiveId] = useState<string | undefined>();

  const countries = useMemo(() => providerCountries(providers), [providers]);
  const visible = useMemo(() => filterProviders(providers, filter), [providers, filter]);
  const visibleIds = useMemo(() => new Set(visible.map((p) => p.id)), [visible]);
  const visiblePoints = points.filter((point) => point.kind === "office" || visibleIds.has(point.id));
  const setField = <K extends keyof ProviderFilter>(key: K, value: ProviderFilter[K]) => setFilter((current) => ({ ...current, [key]: value }));

  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-border pb-5 lg:flex-row lg:flex-wrap lg:items-center">
        <ToggleGroup type="single" variant="outline" value={view} onValueChange={(value) => value && setView(value as "map" | "list")} aria-label={t("View")}>
          <ToggleGroupItem value="map" className={toggleItemClass}>
            <MapIcon aria-hidden="true" /> {t("Map")}
          </ToggleGroupItem>
          <ToggleGroupItem value="list" className={toggleItemClass}>
            <List aria-hidden="true" /> {t("List")}
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline" value={filter.sector} onValueChange={(value) => setField("sector", (value || "all") as ProviderFilter["sector"])} aria-label={t("Sector")}>
          <ToggleGroupItem value="all" className={toggleItemClass}>{t("All sectors")}</ToggleGroupItem>
          <ToggleGroupItem value="seagoing" className={toggleItemClass}>{t("Seagoing")}</ToggleGroupItem>
          <ToggleGroupItem value="inland" className={toggleItemClass}>{t("Inland")}</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline" value={filter.kind} onValueChange={(value) => setField("kind", (value || "all") as ProviderFilter["kind"])} aria-label={t("Provider type")}>
          <ToggleGroupItem value="all" className={toggleItemClass}>{t("All types")}</ToggleGroupItem>
          <ToggleGroupItem value="port" className={toggleItemClass}>{t("Ports")}</ToggleGroupItem>
          <ToggleGroupItem value="service" className={toggleItemClass}>{t("Service providers")}</ToggleGroupItem>
        </ToggleGroup>
        <label className="sr-only" htmlFor="provider-country">
          {t("Country")}
        </label>
        <select
          id="provider-country"
          value={filter.country}
          onChange={(event) => setField("country", event.target.value)}
          className="h-9 rounded-lg border border-input bg-white px-3 text-sm font-medium text-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <option value="all">{t("All countries")}</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
        <div className="relative lg:ml-auto lg:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input type="search" value={filter.query} onChange={(event) => setField("query", event.target.value)} placeholder={t("Search provider or port…")} aria-label={t("Search providers")} className="h-9 pl-9" />
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {t("{visible} of {total} providers", { visible: visible.length, total: providers.length })}
      </p>

      {view === "map" ? (
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <figure className="rounded-2xl border border-border bg-white p-4 md:p-5">
            <div className="relative">
              {baseMap}
              <MapPins points={visiblePoints} activeId={activeId} onSelect={setActiveId} showLabels={false} label={mapLabel} />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <MapLegend labels={legend} />
              <span className="text-xs text-muted-foreground italic">{t("Select a pin to find the provider. Providers without a known location appear in the list only.")}</span>
            </figcaption>
          </figure>
          <ul className="max-h-[560px] divide-y divide-border overflow-y-auto rounded-2xl border border-border bg-white" aria-label={t("Providers")}>
            {visible.map((provider) => (
              <li key={provider.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(provider.location ? provider.id : undefined)}
                  aria-pressed={activeId === provider.id}
                  className={cn("flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-foam", activeId === provider.id && "bg-sky/60")}
                >
                  <ProviderInitials name={provider.name} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-navy">{provider.name}</span>
                    <span className="text-[13px] text-muted-foreground">{[provider.category, provider.country].filter(Boolean).join(" · ")}</span>
                  </span>
                  {provider.incentive && <Badge className="shrink-0 bg-lime-soft text-[#5b6512]">{provider.incentive}</Badge>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((provider) => (
            <li key={provider.id} className="overflow-hidden rounded-2xl border border-border bg-white">
              <div className="relative flex aspect-[16/9] items-center justify-center bg-foam">
                {provider.image ? (
                  <Image src={provider.image.src} alt={provider.image.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" />
                ) : (
                  <ProviderInitials name={provider.name} className="size-16 text-lg" />
                )}
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5">
                  {provider.sectors.map((sector) => (
                    <Badge key={sector} variant="outline">
                      {t(sectorLabels[sector])}
                    </Badge>
                  ))}
                </div>
                <h3 className="mt-3 text-lg font-bold">{provider.name}</h3>
                <p className="text-sm text-muted-foreground">{[provider.category, provider.country].filter(Boolean).join(" · ")}</p>
                {(provider.incentive || provider.note) && <p className="mt-2 text-sm text-foreground">{provider.incentive ?? provider.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}

      {visible.length === 0 && (
        <div className="mt-6 rounded-2xl bg-foam p-8 text-center">
          <p className="text-muted-foreground">{t("No providers match these filters.")}</p>
          <Button variant="outline-navy" className="mt-4" onClick={() => setFilter({ sector: "all", kind: "all", country: "all", query: "" })}>
            {t("Clear filters")}
          </Button>
        </div>
      )}
    </div>
  );
}

function ProviderInitials({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl bg-foam text-[13px] font-bold text-navy", className)} aria-hidden="true">
      {initials}
    </span>
  );
}
