import "server-only";

import { headquarters } from "@/content/providers";
import { getTranslator } from "@/i18n/server";
import { getProviders } from "@/lib/content";
import { toMapPoint } from "@/lib/geo/world";
import type { MapPoint } from "@/lib/geo/types";
import type { Provider, Sector } from "@/types/content";

/** Map points for every provider with a known location, plus the Green Award office. */
export async function getNetworkPoints(sector?: Exclude<Sector, "general">): Promise<MapPoint[]> {
  const [providers, t] = await Promise.all([getProviders(sector), getTranslator()]);
  const providerPoints = providers
    .filter((p): p is Provider & { location: NonNullable<Provider["location"]> } => !!p.location)
    .map((p) => toMapPoint({ id: p.id, label: p.location.label, lat: p.location.lat, lon: p.location.lon, kind: p.kind }));

  return [...providerPoints, toMapPoint({ id: "hq", label: t(headquarters.label), lat: headquarters.lat, lon: headquarters.lon, kind: "office" })];
}
