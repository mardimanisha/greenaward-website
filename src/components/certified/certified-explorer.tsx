"use client";

import { ExternalLink, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useI18n } from "@/i18n/client";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CertifiedShip } from "@/types/content";

const levelStyle = { bronze: "bg-[#8a5c30]", silver: "bg-[#66727e]", gold: "bg-[#8a6c12]" } as const;
const selectClass =
  "h-10 rounded-lg border border-input bg-white px-3 text-sm font-medium text-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
const toggleItemClass = "h-10 px-5 font-semibold data-[state=on]:bg-navy data-[state=on]:text-white";

interface CertifiedExplorerProps {
  ships: CertifiedShip[];
  /** The full public lists in use today */
  fullLists: Record<CertifiedShip["sector"], string>;
}

/** Searchable list of certified ships (Seagoing) or vessels (Inland). The sector lives in the URL. */
export function CertifiedExplorer({ ships, fullLists }: CertifiedExplorerProps) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const sector: CertifiedShip["sector"] = useSearchParams().get("sector") === "inland" ? "inland" : "seagoing";
  const inland = sector === "inland";
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [level, setLevel] = useState("all");

  const inSector = useMemo(() => ships.filter((ship) => ship.sector === sector), [ships, sector]);
  const types = useMemo(() => [...new Set(inSector.map((ship) => ship.type))].sort((a, b) => a.localeCompare(b)), [inSector]);
  const q = query.trim().toLowerCase();
  const visible = inSector.filter(
    (ship) =>
      (type === "all" || ship.type === type) &&
      (level === "all" || ship.level === level || (level === "label" && !!ship.labels?.length)) &&
      (!q || `${ship.name} ${ship.number} ${ship.holder} ${ship.certificate}`.toLowerCase().includes(q)),
  );
  const levelNames = { bronze: t("Bronze"), silver: t("Silver"), gold: t("Gold") };

  function clear() {
    setQuery("");
    setType("all");
    setLevel("all");
  }

  function changeSector(value: string) {
    if (!value) return;
    clear();
    router.replace(value === "inland" ? `${pathname}?sector=inland` : pathname, { scroll: false });
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-lime-soft px-5 py-3.5 text-[15px] text-[#4c550e]">
        <p>{t("Sample list: 24 entries that show how the list will work.")}</p>
        <a href={fullLists[sector]} className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:no-underline">
          {t("Open the full current list")}
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
        <ToggleGroup type="single" variant="outline" value={sector} onValueChange={changeSector} aria-label={t("Sector")}>
          <ToggleGroupItem value="seagoing" className={toggleItemClass}>
            {t("Seagoing ships")}
          </ToggleGroupItem>
          <ToggleGroupItem value="inland" className={toggleItemClass}>
            {t("Inland vessels")}
          </ToggleGroupItem>
        </ToggleGroup>
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label={t("Ship type")} className={selectClass}>
          <option value="all">{t("All ship types")}</option>
          {types.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={level} onChange={(event) => setLevel(event.target.value)} aria-label={inland ? t("Level") : t("Labels")} className={selectClass}>
          <option value="all">{inland ? t("All levels") : t("With or without GHG label")}</option>
          {inland &&
            Object.entries(levelNames).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          <option value="label">{inland ? t("With Platinum Label") : t("With GHG label")}</option>
        </select>
        <div className="relative md:ml-auto md:w-80">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={inland ? t("Name, ENI number or company…") : t("Name, IMO number or company…")}
            aria-label={t("Search certified ships and vessels")}
            className="h-10 pl-9"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {t("{visible} of {total} sample entries", { visible: visible.length, total: inSector.length })}
      </p>

      {visible.length > 0 ? (
        <div className="mt-3 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-foam text-[13px] text-navy">
              <tr>
                <th scope="col" className="px-4 py-3 md:px-5">
                  {t("Name")}
                </th>
                <th scope="col" className="px-4 py-3 max-md:hidden">
                  {inland ? t("ENI number") : t("IMO number")}
                </th>
                <th scope="col" className="px-4 py-3 max-md:hidden">
                  {t("Type")}
                </th>
                <th scope="col" className="px-4 py-3">
                  {inland ? t("Level") : t("Labels")}
                </th>
                <th scope="col" className="px-4 py-3 max-lg:hidden">
                  {t("Certificate holder")}
                </th>
                <th scope="col" className="px-4 py-3 max-md:hidden">
                  {t("Valid until")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.map((ship) => (
                <tr key={ship.number} className="hover:bg-foam/60">
                  <th scope="row" className="px-4 py-3.5 font-bold text-navy md:px-5">
                    {ship.name}
                    <span className="mt-0.5 block text-[13px] font-normal text-muted-foreground lg:hidden">{ship.holder}</span>
                    <span className="block text-[13px] font-normal text-muted-foreground md:hidden">
                      {ship.type} · {inland ? "ENI" : "IMO"} {ship.number}
                    </span>
                    <span className="block text-[13px] font-normal text-muted-foreground md:hidden">
                      {t("Valid until")} {formatDate(ship.expires, locale, "short")}
                    </span>
                  </th>
                  <td className="px-4 py-3.5 tabular-nums max-md:hidden">{ship.number}</td>
                  <td className="px-4 py-3.5 max-md:hidden">{ship.type}</td>
                  <td className="px-4 py-3.5">
                    <span className="flex flex-wrap gap-1.5">
                      {ship.level && <Badge className={cn("text-white", levelStyle[ship.level])}>{levelNames[ship.level]}</Badge>}
                      {ship.labels?.map((label) => (
                        <Badge key={label} className="bg-sky text-navy">
                          {label}
                        </Badge>
                      ))}
                      {!ship.level && !ship.labels && <span className="text-muted-foreground">–</span>}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground max-lg:hidden">{ship.holder}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap max-md:hidden">{formatDate(ship.expires, locale, "short")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 rounded-2xl bg-foam p-8 text-center">
          <p className="text-muted-foreground">{t("No ships in this sample match your search.")}</p>
          <Button variant="outline-navy" className="mt-4" onClick={clear}>
            {t("Clear filters")}
          </Button>
        </div>
      )}
    </div>
  );
}
