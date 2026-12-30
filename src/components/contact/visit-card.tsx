"use client";

import { ArrowUpRight, Maximize2, MapPin, X } from "lucide-react";
import { Dialog } from "radix-ui";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/client";

const { address, location } = siteConfig.contact;
const TILE = 256;
const ZOOM = 16;

/** Position of the office in map tiles (standard web map projection). */
const world = 2 ** ZOOM;
const latitude = (location.lat * Math.PI) / 180;
const x = ((location.lon + 180) / 360) * world;
const y = ((1 - Math.log(Math.tan(latitude) + 1 / Math.cos(latitude)) / Math.PI) / 2) * world;
const tiles = [-1, 0, 1].flatMap((row) => [-2, -1, 0, 1, 2].map((column) => ({ x: Math.floor(x) + column, y: Math.floor(y) + row })));

const query = encodeURIComponent(address.join(", "));
const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${location.lon - 0.009},${location.lat - 0.0035},${location.lon + 0.009},${location.lat + 0.0035}&layer=mapnik&marker=${location.lat},${location.lon}`;

/**
 * Office address with a small map that fills the rest of the card. The address and the small map
 * both open a large map that can be moved and zoomed. The small one is made of plain OpenStreetMap
 * pictures; the interactive map loads only when a visitor opens it.
 */
export function VisitCard({ lines }: { lines: string[] }) {
  const { t } = useI18n();
  return (
    <Dialog.Root>
      <div className="flex gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky text-navy">
          <MapPin className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold">{t("Visit us")}</h2>
          <Dialog.Trigger className="cursor-pointer rounded-sm text-left text-muted-foreground hover:text-ocean focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Dialog.Trigger>
        </div>
      </div>

      <div className="relative mt-4 min-h-44 flex-1 overflow-hidden rounded-xl border border-border bg-sky">
        <Dialog.Trigger
          aria-label={t("Open the map")}
          className="group absolute inset-0 cursor-pointer overflow-hidden rounded-xl focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none focus-visible:ring-inset"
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
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </Dialog.Trigger>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener"
          className="absolute right-0 bottom-0 rounded-tl-md bg-white/85 px-1.5 py-0.5 text-[11px] text-slate hover:underline"
        >
          © OpenStreetMap
        </a>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/50 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex h-[min(720px,calc(100dvh-2rem))] w-[min(1080px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white shadow-lift outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0">
          <div className="flex items-center gap-4 p-4 md:px-6">
            <div className="min-w-0 flex-1">
              <Dialog.Title className="text-lg font-bold">{siteConfig.legalName}</Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground">{lines.join(", ")}</Dialog.Description>
            </div>
            <Button asChild variant="ocean" size="lg" className="max-sm:hidden">
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener">
                {t("Plan your route")}
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </a>
            </Button>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon-lg" aria-label={t("Close")}>
                <X className="size-5" aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>
          <iframe src={embedUrl} title={t("Map of the Green Award office")} className="w-full flex-1 border-0 bg-sky" />
          <Button asChild variant="ocean" size="xl" className="m-4 sm:hidden">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener">
              {t("Plan your route")}
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
            </a>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
