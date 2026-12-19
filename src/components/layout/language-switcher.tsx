"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { localeNames, localizePath, locales, splitLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

/** EN · NL · DE · FR. Each link opens the same page in that language. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale: current, t } = useI18n();
  const { path } = splitLocale(usePathname());

  return (
    <nav aria-label={t("Language")} className={className}>
      <ul className="flex items-center gap-0.5">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <NextLink
                href={localizePath(path, locale)}
                hrefLang={locale}
                lang={locale}
                title={localeNames[locale]}
                aria-label={localeNames[locale]}
                aria-current={active ? "true" : undefined}
                scroll={false}
                className={cn(
                  "block rounded-full px-2 py-0.5 text-xs font-semibold uppercase transition-colors",
                  active ? "bg-white text-navy" : "text-sky/80 hover:bg-white/10 hover:text-white",
                )}
              >
                {locale}
              </NextLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
