import data from "@/content/certified.json" with { type: "json" };
import type { CertifiedShip } from "@/types/content";

/**
 * All certified ships and vessels, from the public lists on greenaward.org.
 * Refresh with `npm run ships:update`; do not edit certified.json by hand.
 */
export const certifiedShips = data.ships as CertifiedShip[];

/** The day the lists were taken over (ISO date). */
export const certifiedUpdated: string = data.updated;
