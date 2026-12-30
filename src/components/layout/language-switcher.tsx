"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/client";
import { localeNames, localizePath, locales, splitLocale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Drop-down with the four languages. Each one opens the same page in that language; the current one is highlighted. */
export function LanguageSwitcher() {
  const { locale: current, t } = useI18n();
  const { path } = splitLocale(usePathname());

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline-inverse"
          size="xs"
          className="h-7 rounded-full bg-white/10 px-3 text-[13px] font-semibold"
          aria-label={`${t("Language")}: ${localeNames[current]}`}
        >
          <Globe data-icon="inline-start" aria-hidden="true" />
          {localeNames[current]}
          <ChevronDown data-icon="inline-end" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 space-y-0.5 p-1.5">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <DropdownMenuItem
              key={locale}
              asChild
              className={cn(
                "cursor-pointer justify-between px-3 py-2 font-medium text-navy",
                active && "bg-navy font-semibold text-white focus:bg-navy focus:text-white not-data-[variant=destructive]:focus:**:text-white",
              )}
            >
              <NextLink href={localizePath(path, locale)} hrefLang={locale} lang={locale} aria-current={active ? "true" : undefined} scroll={false}>
                {localeNames[locale]}
                {active && <Check aria-hidden="true" />}
              </NextLink>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
