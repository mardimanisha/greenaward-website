import { ArrowRight, Download as DownloadIcon, FileText } from "lucide-react";

import { downloads, type InlandDocuments } from "@/content/downloads";
import { defaultLocale, localeNames, locales, localeTags, type Locale } from "@/i18n/config";
import { Link } from "@/i18n/link";
import { getLocale, getTranslator } from "@/i18n/server";
import { getProgrammes } from "@/lib/content";
import type { Download } from "@/types/content";

const card = "overflow-hidden rounded-2xl border border-border bg-white";
const headCell = "px-4 py-3 text-[13px] font-semibold text-navy";

/** Link to a file, with its format and size. A file that has not been imported yet is "coming soon". */
async function FileLink({ file, name, label }: { file: Download; /** Read out by screen readers, e.g. "Oil Tankers: Requirements" */ name: string; label?: string }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslator()]);
  if (!file.href) return <span className="text-[13px] text-muted-foreground">{t("File coming soon")}</span>;
  const size = ((file.size ?? 0) / 1024 / 1024).toLocaleString(localeTags[locale], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <a href={file.href} download className="inline-flex flex-wrap items-center gap-x-1.5 text-sm font-semibold text-ocean hover:underline">
      <DownloadIcon className="size-4" aria-hidden="true" />
      <span className="sr-only">{name}: </span>
      {label ?? file.format}
      <span className="text-[12.5px] font-normal whitespace-nowrap text-muted-foreground">
        {label && `${file.format} · `}
        {size} MB
      </span>
    </a>
  );
}

function FormLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean hover:underline">
      {children} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}

/** The general documents as cards and a table with three files per ship type. */
export async function SeagoingDocuments() {
  const t = await getTranslator();
  const { general, ships } = downloads.seagoing;
  const columns = [
    ["requirements", t("Requirements")],
    ["office", t("Office checklist")],
    ["ship", t("Ship checklist")],
  ] as const;
  return (
    <div className="space-y-5">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {general.map((file) => (
          <li key={file.title} className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-white p-4">
            <span lang="en" className="leading-snug font-semibold text-navy">
              {file.title}
            </span>
            <span>
              <FileLink file={file} name={file.title} />
            </span>
          </li>
        ))}
      </ul>
      <div className={card}>
        <table className="w-full text-left text-[15px] max-md:block">
          <thead className="bg-foam max-md:sr-only">
            <tr>
              <th scope="col" className={headCell}>{t("Ship type")}</th>
              <th scope="col" className={headCell}>{t("Version")}</th>
              {columns.map(([key, label]) => (
                <th key={key} scope="col" className={headCell}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border max-md:block">
            {ships.map((ship) => (
              <tr key={ship.name} className="max-md:grid max-md:gap-1.5 max-md:px-4 max-md:py-4 md:hover:bg-foam/60">
                <th scope="row" lang="en" className="font-bold text-navy md:px-4 md:py-3.5">
                  {ship.name}
                </th>
                <td className="text-muted-foreground tabular-nums md:px-4 md:py-3.5">
                  <span className="md:hidden">{t("Version")} </span>
                  {ship.version}
                </td>
                {columns.map(([key, label]) => (
                  <td key={key} className="max-md:flex max-md:justify-between max-md:gap-4 md:px-4 md:py-3.5">
                    <span className="text-sm md:hidden" aria-hidden="true">
                      {label}
                    </span>
                    <FileLink file={ship[key]} name={`${ship.name}: ${label}`} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <FormLink href="/apply/seagoing">{t("Application: seagoing ship")}</FormLink>
    </div>
  );
}

const inlandKinds: (keyof InlandDocuments)[] = ["requirements", "guide", "tariffs"];

/** One table per programme, with every document in four languages; the visitor's language comes first. */
export async function InlandDocuments({ programme }: { programme?: string }) {
  const [locale, t, programmes] = await Promise.all([getLocale(), getTranslator(), getProgrammes()]);
  const languages: Locale[] = [locale, ...locales.filter((other) => other !== locale)];
  const forms: Record<string, string> = {
    "inland-navigation": t("Application: inland vessel"),
    "river-cruise-vessels": t("Application: river cruise vessel"),
    "river-cruise-terminals": t("Application: river cruise terminal"),
  };
  return (
    <div className="space-y-6">
      {programmes
        .filter(({ slug }) => downloads.inland[slug] && (!programme || slug === programme))
        .map(({ slug, name }) => {
          const { version, files } = downloads.inland[slug];
          return (
            <div key={slug} className={card}>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-3.5">
                <h3 className="text-[17px] font-bold">
                  {name} <span className="ml-1 text-sm font-normal text-muted-foreground">{version}</span>
                </h3>
                <FormLink href={`/apply/inland?programme=${slug}`}>{forms[slug]}</FormLink>
              </div>
              <table className="w-full text-left text-[15px] max-md:block md:table-fixed">
                <thead className="bg-foam max-md:sr-only">
                  <tr>
                    <th scope="col" className={`${headCell} w-[30%]`}>{t("Document")}</th>
                    {languages.map((language) => (
                      <th key={language} scope="col" lang={language} className={headCell}>
                        {localeNames[language]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border max-md:block max-md:border-t">
                  {inlandKinds.map((kind) => (
                    <tr key={kind} className="max-md:grid max-md:gap-1.5 max-md:px-4 max-md:py-4 md:hover:bg-foam/60">
                      <th scope="row" lang={locale} className="font-semibold text-navy md:px-4 md:py-3.5">
                        {files[locale][kind].title}
                      </th>
                      {languages.map((language) => (
                        <td key={language} className="max-md:flex max-md:justify-between max-md:gap-4 md:px-4 md:py-3.5">
                          <span className="text-sm md:hidden" lang={language} aria-hidden="true">
                            {localeNames[language]}
                          </span>
                          <FileLink file={files[language][kind]} name={`${files[locale][kind].title}, ${localeNames[language]}`} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
    </div>
  );
}

/** A single document in a card: the GHG infosheet, or the CO₂ letter in four languages. */
export async function SingleDownload({ source }: { source: "infosheet" | "letters" }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslator()]);
  const title = source === "infosheet" ? t("GHG label infosheet") : t("Information letter to certificate holders");
  const languages = locales.toSorted((a, b) => Number(b === locale) - Number(a === locale));
  return (
    <div className={`${card} flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4`}>
      <span className="flex size-10 items-center justify-center rounded-lg bg-sky text-navy">
        <FileText className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 basis-60">
        <span className="block font-semibold text-navy">{title}</span>
        {source === "infosheet" && locale !== defaultLocale && <span className="text-sm text-muted-foreground">{localeNames.en}</span>}
      </span>
      {source === "infosheet" ? (
        <FileLink file={downloads.infosheet} name={title} label={t("Download")} />
      ) : (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {languages.map((language) => (
            <li key={language} lang={language}>
              <FileLink file={downloads.letters[language]} name={title} label={localeNames[language]} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
