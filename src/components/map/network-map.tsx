import { MapLegend, MapPins } from "@/components/map/map-pins";
import { WorldMapBase } from "@/components/map/world-map-base";
import { getNetworkPoints } from "@/lib/geo/network";
import { cn } from "@/lib/utils";
import type { Sector } from "@/types/content";

/** Static network map (homepage, provider pages). Points come straight from the provider directory. */
export function NetworkMap({ sector, className }: { sector?: Exclude<Sector, "general">; className?: string }) {
  const points = getNetworkPoints(sector);
  return (
    <figure className={cn("rounded-2xl bg-white p-5 shadow-soft md:p-6", className)}>
      <div className="relative">
        <WorldMapBase className="block h-auto w-full" />
        <MapPins points={points} />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <MapLegend />
        <span className="text-xs text-muted-foreground italic">Locations shown where known in the directory</span>
      </figcaption>
    </figure>
  );
}
