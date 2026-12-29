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
import { countByArea, criterionLabels, filterProviders, noFilter, providerCountries, sectorCriteria, type ProviderFilter } from "@/lib/providers";
import { cn } from "@/lib/utils";
import type { Provider, ProviderCriterion } from "@/types/content";

interface ProviderExplorerProps {
  providers: Provider[];
  /** Projected map areas (computed on the server). */
  points: MapPoint[];
  /** The server-rendered dotted world map, passed in so map data never ships to the browser. */
  baseMap: React.ReactNode;
}

const selectClass =
  "h-9 max-w-full rounded-lg border border-input bg-white px-3 text-sm font-medium text-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
const toggleItemClass = "h-9 px-3.5 text-[13.5px] font-semibold data-[state=on]:bg-navy data-[state=on]:text-white";

/** Incentive Provider Directory: map and list views with filters by sector, type, country and certification criteria. */
export function ProviderExplorer({ providers, points, baseMap }: ProviderExplorerProps) {
  const { t } = useI18n();
  const [view, setView] = useState<"map" | "list">("map");
  const [filter, setFilter] = useState<ProviderFilter>(noFilter);
  /** Area chosen on the map; narrows the list beside it */
  const [area, setArea] = useState<string | undefined>();

  const countries = useMemo(() => providerCountries(providers), [providers]);
  const visible = useMemo(() => filterProviders(providers, filter), [providers, filter]);
  const counts = useMemo(() => countByArea(visible), [visible]);
  const activeArea = area && counts[area] ? area : undefined;
  const listed = activeArea ? visible.filter((provider) => provider.area === activeArea) : visible;
  const areaLabel = points.find((point) => point.id === activeArea)?.label;
  const setField = <K extends keyof ProviderFilter>(key: K, value: ProviderFilter[K]) => setFilter((current) => ({ ...current, [key]: value }));

  function setSector(sector: ProviderFilter["sector"]) {
    setFilter((current) => {
      const keep = sector === "all" || current.criterion === "all" || sectorCriteria[sector].includes(current.criterion);
      return { ...current, sector, criterion: keep ? current.criterion : "all" };
    });
  }

  const criterionOptions = (sector: keyof typeof sectorCriteria) =>
    sectorCriteria[sector].map((criterion) => (
      <option key={criterion} value={criterion}>
        {t(criterionLabels[criterion])}
      </option>
    ));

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
        <ToggleGroup type="single" variant="outline" value={filter.sector} onValueChange={(value) => setSector((value || "all") as ProviderFilter["sector"])} aria-label={t("Sector")}>
          <ToggleGroupItem value="all" className={toggleItemClass}>{t("All sectors")}</ToggleGroupItem>
          <ToggleGroupItem value="seagoing" className={toggleItemClass}>{t("Seagoing")}</ToggleGroupItem>
          <ToggleGroupItem value="inland" className={toggleItemClass}>{t("Inland")}</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline" value={filter.kind} onValueChange={(value) => setField("kind", (value || "all") as ProviderFilter["kind"])} aria-label={t("Provider type")}>
          <ToggleGroupItem value="all" className={toggleItemClass}>{t("All types")}</ToggleGroupItem>
          <ToggleGroupItem value="port" className={toggleItemClass}>{t("Ports")}</ToggleGroupItem>
          <ToggleGroupItem value="service" className={toggleItemClass}>{t("Service providers")}</ToggleGroupItem>
        </ToggleGroup>
        <div className="-mb-3 hidden basis-full lg:block" aria-hidden="true" />
        <label className="sr-only" htmlFor="provider-country">
          {t("Country")}
        </label>
        <select
          id="provider-country"
          value={filter.country}
          onChange={(event) => setField("country", event.target.value)}
          className={selectClass}
        >
          <option value="all">{t("All countries")}</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="provider-criterion">
          {t("Certification criteria")}
        </label>
        <select id="provider-criterion" value={filter.criterion} onChange={(event) => setField("criterion", event.target.value as ProviderCriterion | "all")} className={selectClass}>
          <option value="all">{t("All ship types and levels")}</option>
          {filter.sector !== "inland" && <optgroup label={t("Seagoing: ship type")}>{criterionOptions("seagoing")}</optgroup>}
          {filter.sector !== "seagoing" && <optgroup label={t("Inland: level or label")}>{criterionOptions("inland")}</optgroup>}
        </select>
        <div className="relative lg:ml-auto lg:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input type="search" value={filter.query} onChange={(event) => setField("query", event.target.value)} placeholder={t("Search provider or port…")} aria-label={t("Search providers")} className="h-9 pl-9" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <p aria-live="polite">{t("{visible} of {total} providers in this preview", { visible: visible.length, total: providers.length })}</p>
        <p className="rounded-full bg-lime-soft px-3 py-1 text-[13px] font-medium text-[#5b6512]">{t("Preview: a selection of the network, not the full list.")}</p>
      </div>

      {view === "map" ? (
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <figure className="self-start rounded-2xl border border-border bg-white p-4 md:p-5">
            <div className="relative">
              {baseMap}
              <MapPins points={points} counts={counts} activeId={activeArea} onSelect={(id) => setArea(id === activeArea ? undefined : id)} label={t("Map of Green Award network locations")} />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <MapLegend area={t("Incentive providers in this area")} office={t("Green Award office")} />
              <span className="text-xs text-muted-foreground italic">{t("Select an area to see its providers.")}</span>
            </figcaption>
          </figure>
          <div className="flex max-h-[560px] flex-col overflow-hidden rounded-2xl border border-border bg-white">
            {activeArea && (
              <div className="flex items-center justify-between gap-3 border-b border-border bg-foam px-4 py-2.5">
                <p className="font-semibold text-navy">{areaLabel}</p>
                <button type="button" onClick={() => setArea(undefined)} className="text-sm font-semibold text-ocean hover:underline">
                  {t("Show all areas")}
                </button>
              </div>
            )}
            <ul className="divide-y divide-border overflow-y-auto" aria-label={t("Providers")} tabIndex={0}>
              {listed.map((provider) => (
                <li key={provider.id} className="flex items-center gap-3 px-4 py-3">
                  <ProviderInitials name={provider.name} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-navy">{provider.name}</span>
                    <span className="block text-[13px] text-muted-foreground">{[provider.category, provider.country].filter(Boolean).join(" · ")}</span>
                    <span className="block text-[13px] text-muted-foreground">{provider.incentive}</span>
                  </span>
                  {provider.rate && <Badge className="shrink-0 bg-lime-soft text-[#5b6512]">{provider.rate}</Badge>}
                </li>
              ))}
            </ul>
          </div>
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
                <p className="mt-3 text-sm font-semibold text-navy">{[provider.incentive, provider.rate].filter(Boolean).join(" · ")}</p>
                <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                  {t("For:")} {provider.criteria.map((criterion) => t(criterionLabels[criterion])).join(", ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {visible.length === 0 && (
        <div className="mt-6 rounded-2xl bg-foam p-8 text-center">
          <p className="text-muted-foreground">{t("No providers match these filters.")}</p>
          <Button variant="outline-navy" className="mt-4" onClick={() => setFilter(noFilter)}>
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
