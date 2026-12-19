"use client";

import NextLink from "next/link";

import { localizePath } from "@/i18n/config";
import { useI18n } from "@/i18n/client";

/**
 * next/link that keeps the visitor in their language: content hrefs are written once in English
 * ("/seagoing") and become "/nl/seagoing" on the Dutch site. External links pass through.
 */
export function Link({ href, ...props }: React.ComponentProps<typeof NextLink>) {
  const { locale } = useI18n();
  return <NextLink href={typeof href === "string" ? localizePath(href, locale) : href} {...props} />;
}
