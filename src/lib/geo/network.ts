import "server-only";

import { getMapAreas } from "@/lib/content";
import { toMapPoint } from "@/lib/geo/world";
import type { MapPoint } from "@/lib/geo/types";

/** Every area of the network map, plus the Green Award office. */
export async function getNetworkPoints(): Promise<MapPoint[]> {
  const { areas, office } = await getMapAreas();
  return [...areas.map((area) => toMapPoint(area, "area")), toMapPoint(office, "office")];
}
