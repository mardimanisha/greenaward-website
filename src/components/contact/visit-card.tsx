import { ArrowUpRight, MapPin } from "lucide-react";

import { siteConfig } from "@/config/site";
import { getTranslator } from "@/i18n/server";

const { location, mapHref } = siteConfig.contact;
const TILE = 256;
const ZOOM = 16;

/** Position of the office in map tiles (standard web map projection). */
const world = 2 ** ZOOM;
const latitude = (location.lat * Math.PI) / 180;
const x = ((location.lon + 180) / 360) * world;
const y = ((1 - Math.log(Math.tan(latitude) + 1 / Math.cos(latitude)) / Math.PI) / 2) * world;
const tiles = [-1, 0, 1].flatMap((row) => [-2, -1, 0, 1, 2].map((column) => ({ x: Math.floor(x) + column, y: Math.floor(y) + row })));

/**
 * Office address with a small map that fills the rest of the card. Both open Google Maps in a new tab.
 * The small map is made of plain OpenStreetMap pictures, so no map cookies are set on this website.
 */
export async function VisitCard({ lines }: { lines: string[] }) {
  const t = await getTranslator();
  return (
    <>
      <div className="flex gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky text-navy">
          <MapPin className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold">{t("Visit us")}</h2>
          <a href={mapHref} target="_blank" rel="noopener" className="block rounded-sm text-muted-foreground hover:text-ocean focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </a>
        </div>
      </div>

      <div className="relative mt-4 min-h-44 flex-1 overflow-hidden rounded-xl border border-border bg-sky">
        <a
          href={mapHref}
          target="_blank"
          rel="noopener"
          aria-label={t("Open in Google Maps")}
          className="group absolute inset-0 overflow-hidden rounded-xl focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none focus-visible:ring-inset"
        >
          {tiles.map((tile) => (
            // eslint-disable-next-line @next/next/no-img-element -- map pictures must come straight from OpenStreetMap
            <img
              key={`${tile.x}-${tile.y}`}
              src={`https://tile.openstreetmap.org/${ZOOM}/${tile.x}/${tile.y}.png`}
              alt=""
              width={TILE}
              height={TILE}
              loading="lazy"
              className="absolute max-w-none"
              style={{ left: `calc(50% + ${Math.round((tile.x - x) * TILE)}px)`, top: `calc(50% + ${Math.round((tile.y - y) * TILE)}px)` }}
            />
          ))}
          <MapPin className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-[92%] fill-ocean text-white drop-shadow-md transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
          <span className="absolute top-2.5 right-2.5 grid size-9 place-items-center rounded-lg bg-white text-navy shadow-soft transition-colors group-hover:bg-ocean group-hover:text-white">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </a>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener"
          className="absolute right-0 bottom-0 rounded-tl-md bg-white/85 px-1.5 py-0.5 text-[11px] text-slate hover:underline"
        >
          © OpenStreetMap
        </a>
      </div>
    </>
  );
}
