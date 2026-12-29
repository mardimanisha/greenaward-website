import { MapLegend, MapPins } from "@/components/map/map-pins";
import { WorldMapBase } from "@/components/map/world-map-base";
import { getTranslator } from "@/i18n/server";
import { getProviders } from "@/lib/content";
import { getNetworkPoints } from "@/lib/geo/network";
import { countByArea } from "@/lib/providers";
import { cn } from "@/lib/utils";
import type { Sector } from "@/types/content";

/** Static network map (homepage, provider pages). The numbers come from the provider directory. */
export async function NetworkMap({ sector, className }: { sector?: Exclude<Sector, "general">; className?: string }) {
  const [points, providers, t] = await Promise.all([getNetworkPoints(), getProviders(sector), getTranslator()]);
  return (
    <figure className={cn("rounded-2xl bg-white p-5 shadow-soft md:p-6", className)}>
      <div className="relative">
        <WorldMapBase className="block h-auto w-full" />
        <MapPins points={points} counts={countByArea(providers)} label={t("Map of Green Award network locations")} />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <MapLegend area={t("Incentive providers in this area")} office={t("Green Award office")} />
        <span className="text-xs text-muted-foreground italic">{t("Preview: a selection of the network, not the full list.")}</span>
      </figcaption>
    </figure>
  );
}
