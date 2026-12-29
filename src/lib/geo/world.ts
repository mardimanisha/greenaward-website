import "server-only";

import { geoContains, geoEqualEarth } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import land110m from "world-atlas/land-110m.json";

import { MAP_HEIGHT, MAP_WIDTH, type MapPoint } from "@/lib/geo/types";
import type { MapArea } from "@/types/content";

/**
 * Builds the dotted world map at build time (server only), so no map library or
 * geography data is shipped to the browser. Pins are projected with the same projection.
 */

export { MAP_HEIGHT, MAP_WIDTH };
const DOT_SPACING = 8.5;

const topology = land110m as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topology, topology.objects.land) as Feature<Geometry> | FeatureCollection<Geometry>;

const projection = geoEqualEarth().fitExtent(
  [
    [6, 6],
    [MAP_WIDTH - 6, MAP_HEIGHT + 60],
  ],
  { type: "Sphere" },
);

let cachedDots: { x: number; y: number }[] | null = null;

export function getLandDots(): { x: number; y: number }[] {
  if (cachedDots) return cachedDots;
  const dots: { x: number; y: number }[] = [];
  for (let y = DOT_SPACING / 2; y < MAP_HEIGHT; y += DOT_SPACING) {
    for (let x = DOT_SPACING / 2; x < MAP_WIDTH; x += DOT_SPACING) {
      const lonLat = projection.invert?.([x, y]);
      if (!lonLat || lonLat[1] < -58) continue; // leave out Antarctica
      if (geoContains(land, lonLat)) dots.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
    }
  }
  cachedDots = dots;
  return dots;
}

export function projectPoint(lat: number, lon: number): { x: number; y: number } {
  const [x, y] = projection([lon, lat]) ?? [0, 0];
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

export function toMapPoint(area: MapArea, kind: MapPoint["kind"]): MapPoint {
  const origin = projectPoint(area.lat, area.lon);
  return { id: area.id, label: area.label, kind, side: area.side, origin, x: origin.x + (area.offset?.x ?? 0), y: origin.y + (area.offset?.y ?? 0) };
}
