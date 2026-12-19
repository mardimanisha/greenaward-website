/** A location already projected into the map's viewBox coordinates. Safe to pass to client components. */
export interface MapPoint {
  id: string;
  label: string;
  kind: "port" | "service" | "office";
  x: number;
  y: number;
}

/** Shared map dimensions, used by the server-side projection and the pin overlay. */
export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 470;
