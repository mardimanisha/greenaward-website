"use client";

import NextLink from "next/link";

import { localizePath } from "@/i18n/config";
import { useI18n } from "@/i18n/client";

/**
 * next/link that keeps the visitor in their language: content hrefs are written once in English
 * ("/seagoing") and become "/nl/seagoing" on the Dutch site. External links pass through.
 * A link to the page the visitor is already on goes back to its top, so a click never seems to do nothing.
 */
export function Link({ href, onClick, ...props }: React.ComponentProps<typeof NextLink>) {
  const { locale } = useI18n();
  const target = typeof href === "string" ? localizePath(href, locale) : href;

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || props.scroll === false) return;
    if (props.target || target !== window.location.pathname + window.location.search) return;
    // Nothing to load. Letting the router "navigate" to the same page would cancel the scroll.
    event.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", target);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return <NextLink href={target} onClick={handleClick} {...props} />;
}
