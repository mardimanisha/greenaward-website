import { MapLegend, MapPins, mapLegendLabels } from "@/components/map/map-pins";
import { WorldMapBase } from "@/components/map/world-map-base";
import { getTranslator } from "@/i18n/server";
import { getNetworkPoints } from "@/lib/geo/network";
import { cn } from "@/lib/utils";
import type { MapPoint } from "@/lib/geo/types";
import type { Sector } from "@/types/content";

/** Static network map (homepage, provider pages). Points come straight from the provider directory. */
export async function NetworkMap({ sector, className }: { sector?: Exclude<Sector, "general">; className?: string }) {
  const [points, t] = await Promise.all([getNetworkPoints(sector), getTranslator()]);
  return (
    <figure className={cn("rounded-2xl bg-white p-5 shadow-soft md:p-6", className)}>
      <div className="relative">
        <WorldMapBase className="block h-auto w-full" />
        <MapPins points={points} label={t("Map of Green Award network locations")} />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <MapLegend labels={translatedLegend(t)} />
        <span className="text-xs text-muted-foreground italic">{t("Locations shown where known in the directory")}</span>
      </figcaption>
    </figure>
  );
}

export function translatedLegend(t: (source: string) => string): Record<MapPoint["kind"], string> {
  return { port: t(mapLegendLabels.port), service: t(mapLegendLabels.service), office: t(mapLegendLabels.office) };
}
