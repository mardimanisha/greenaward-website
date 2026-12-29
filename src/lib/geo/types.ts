/** A map area projected into the map's viewBox coordinates. Safe to pass to client components. */
export interface MapPoint {
  id: string;
  label: string;
  kind: "area" | "office";
  /** Where the pin is drawn */
  x: number;
  y: number;
  /** The true location; a thin line joins it to the pin when the pin has been moved */
  origin: { x: number; y: number };
  side: "left" | "right";
}

/** Shared map dimensions, used by the server-side projection and the pin overlay. */
export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 470;
