"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { CertifiedSkeleton } from "@/components/certified/certified-skeleton";
import { CompanyLogo } from "@/components/providers/provider-details";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useI18n } from "@/i18n/client";
import { localeTags } from "@/i18n/config";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CertificateHolder, CertifiedShip } from "@/types/content";

const levelStyle = { bronze: "bg-[#8a5c30]", silver: "bg-[#66727e]", gold: "bg-[#8a6c12]" } as const;
const selectClass =
  "h-10 rounded-lg border border-input bg-white px-3 text-sm font-medium text-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
const PAGE_SIZE = 50;
const toggleItemClass = "h-10 px-5 font-semibold data-[state=on]:bg-navy data-[state=on]:text-white";

interface CertifiedExplorerProps {
  /** Ship types and labels in the visitor's language */
  names: Record<string, string>;
  /** ISO date of the lists */
  updated: string;
  /** Companies with a certificate for seagoing ships */
  holders: CertificateHolder[];
}

const NO_SHIPS: CertifiedShip[] = [];

/**
 * Searchable list of certified ships (Seagoing) or vessels (Inland). The sector lives in the URL.
 * The full list is a separate file, loaded once; after that, switching and filtering need no server.
 */
export function CertifiedExplorer({ names, updated, holders }: CertifiedExplorerProps) {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const tab = useSearchParams().get("sector") ?? "seagoing";
  const companies = tab === "holders";
  const sector: CertifiedShip["sector"] = tab === "inland" ? "inland" : "seagoing";
  const inland = sector === "inland";
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [level, setLevel] = useState("all");
  const [page, setPage] = useState(1);
  const results = useRef<HTMLDivElement>(null);

  const [loaded, setLoaded] = useState<CertifiedShip[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    import("@/content/certified.json").then(
      (file) => current && setLoaded(file.default.ships as CertifiedShip[]),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, []);
  const ships = useMemo(
    () => loaded?.map((ship) => ({ ...ship, type: names[ship.type] ?? ship.type, labels: ship.labels?.map((label) => names[label] ?? label) })) ?? NO_SHIPS,
    [loaded, names],
  );

  const inSector = useMemo(() => ships.filter((ship) => ship.sector === sector), [ships, sector]);
  const types = useMemo(() => [...new Set(inSector.map((ship) => ship.type))].sort((a, b) => a.localeCompare(b)), [inSector]);
  const q = query.trim().toLowerCase();
  const visible = inSector.filter(
    (ship) =>
      (type === "all" || ship.type === type) &&
      (level === "all" || ship.level === level || (level === "label" && !!ship.labels?.length)) &&
      (!q || `${ship.name} ${ship.number} ${ship.holder}`.toLowerCase().includes(q)),
  );
  const number = (value: number) => value.toLocaleString(localeTags[locale]);
  const levelNames = { bronze: t("Bronze"), silver: t("Silver"), gold: t("Gold") };

  const pages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const rows = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function filter(set: (value: string) => void, value: string) {
    set(value);
    setPage(1);
  }

  function goTo(next: number) {
    setPage(next);
    results.current?.scrollIntoView({ block: "start" });
  }

  function clear() {
    setPage(1);
    setQuery("");
    setType("all");
    setLevel("all");
  }

  function changeSector(value: string) {
    if (!value) return;
    clear();
    // Only the address changes: the list is already here, so the page is not requested again.
    window.history.replaceState(null, "", value === "seagoing" ? pathname : `${pathname}?sector=${value}`);
  }

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
        <ToggleGroup type="single" variant="outline" value={companies ? tab : sector} onValueChange={changeSector} aria-label={t("List")} className="flex-wrap">
          <ToggleGroupItem value="seagoing" className={toggleItemClass}>
            {t("Seagoing ships")}
          </ToggleGroupItem>
          <ToggleGroupItem value="inland" className={toggleItemClass}>
            {t("Inland vessels")}
          </ToggleGroupItem>
          <ToggleGroupItem value="holders" className={toggleItemClass}>
            {t("Certificate holders")}
          </ToggleGroupItem>
        </ToggleGroup>
        {!companies && (
          <>
            <select value={type} onChange={(event) => filter(setType, event.target.value)} aria-label={t("Ship type")} className={selectClass}>
              <option value="all">{t("All ship types")}</option>
              {types.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select value={level} onChange={(event) => filter(setLevel, event.target.value)} aria-label={inland ? t("Level") : t("Labels")} className={selectClass}>
              <option value="all">{inland ? t("All levels") : t("With or without GHG label")}</option>
              {inland &&
                Object.entries(levelNames).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              <option value="label">{inland ? t("With Platinum Label") : t("With GHG label")}</option>
            </select>
          </>
        )}
        <div className="relative md:ml-auto md:w-80">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(event) => filter(setQuery, event.target.value)}
            placeholder={companies ? t("Company name…") : inland ? t("Name, ENI number or company…") : t("Name, IMO number or company…")}
            aria-label={companies ? t("Search certificate holders") : t("Search certified ships and vessels")}
            className="h-10 pl-9"
          />
        </div>
      </div>

      {companies ? (
        <HolderList
          holders={holders.filter(({ name }) => name.toLowerCase().includes(q))}
          total={holders.length}
          onShowShips={(name) => {
            changeSector("seagoing");
            setQuery(name);
          }}
          onClear={clear}
        />
      ) : failed ? (
        <div role="alert" className="mt-4 rounded-2xl bg-foam p-8 text-center">
          <p className="text-muted-foreground">{t("The list could not be loaded. Please check your connection.")}</p>
          <Button variant="outline-navy" className="mt-4" onClick={() => window.location.reload()}>
            {t("Try again")}
          </Button>
        </div>
      ) : !loaded ? (
        <CertifiedSkeleton label={t("Loading the list…")} />
      ) : (
        <>
          <div ref={results} className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-muted-foreground">
            <p aria-live="polite">
              {inland
                ? t("{visible} of {total} certified vessels", { visible: number(visible.length), total: number(inSector.length) })
                : t("{visible} of {total} certified ships", { visible: number(visible.length), total: number(inSector.length) })}
            </p>
            <p>{t("Updated {date}", { date: formatDate(updated, locale) })}</p>
          </div>

          {visible.length > 0 ? (
            <>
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
                    {rows.map((ship) => (
                      <tr key={ship.number} className="hover:bg-foam/60">
                        <th scope="row" className="px-4 py-3.5 font-bold text-navy md:px-5">
                          {ship.name}
                          <span className="mt-0.5 block text-[13px] font-normal text-muted-foreground lg:hidden">{ship.holder || t("Private owner")}</span>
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
                        <td className="px-4 py-3.5 text-muted-foreground max-lg:hidden">{ship.holder || t("Private owner")}</td>
                        <td className="px-4 py-3.5 whitespace-nowrap max-md:hidden">{formatDate(ship.expires, locale, "short")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {pages > 1 && (
                <nav aria-label={t("Pages")} className="mt-5 flex items-center justify-center gap-4 text-sm">
                  <Button variant="outline-navy" onClick={() => goTo(page - 1)} disabled={page === 1}>
                    <ChevronLeft aria-hidden="true" /> {t("Previous")}
                  </Button>
                  <span className="tabular-nums">{t("Page {page} of {pages}", { page, pages })}</span>
                  <Button variant="outline-navy" onClick={() => goTo(page + 1)} disabled={page === pages}>
                    {t("Next")} <ChevronRight aria-hidden="true" />
                  </Button>
                </nav>
              )}
            </>
          ) : (
            <div className="mt-4 rounded-2xl bg-foam p-8 text-center">
              <p className="text-muted-foreground">{t("No ships match your search.")}</p>
              <Button variant="outline-navy" className="mt-4" onClick={clear}>
                {t("Clear filters")}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** The companies with a certificate for seagoing ships. */
function HolderList({ holders, total, onShowShips, onClear }: { holders: CertificateHolder[]; total: number; onShowShips: (name: string) => void; onClear: () => void }) {
  const { t } = useI18n();
  return (
    <>
      <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
        {t("{visible} of {total} certificate holders", { visible: holders.length, total })}
      </p>
      {holders.length > 0 ? (
        <ul className="mt-3 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
          {holders.map(({ id, name, logo, website, ships }) => (
            <li key={id} className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 md:px-5">
              <CompanyLogo name={name} logo={logo} />
              <span className="min-w-0 flex-1 basis-40">
                <span className="block font-bold text-navy">{name}</span>
                {website && (
                  <a href={website} target="_blank" rel="noopener noreferrer" className="text-sm text-ocean hover:underline">
                    {t("Website")}
                    <span className="sr-only">: {name}</span>
                  </a>
                )}
              </span>
              {ships > 0 && (
                <button type="button" onClick={() => onShowShips(name)} className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-ocean hover:underline">
                  {t("Show ships")} ({ships})<span className="sr-only">: {name}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl bg-foam p-8 text-center">
          <p className="text-muted-foreground">{t("No companies match your search.")}</p>
          <Button variant="outline-navy" className="mt-4" onClick={onClear}>
            {t("Clear filters")}
          </Button>
        </div>
      )}
    </>
  );
}
