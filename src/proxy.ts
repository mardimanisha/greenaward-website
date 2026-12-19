import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, splitLocale } from "@/i18n/config";
import { getAllPaths } from "@/lib/routes";

const known = new Set([...getAllPaths(), "/inland/programmes"]);

/**
 * Maps public URLs onto the app/[lang] routes:
 * - "/seagoing" (English, unprefixed)  → /en/seagoing
 * - "/nl/seagoing"                     → served as is
 * - "/en/seagoing"                     → redirected to "/seagoing", so English has one URL
 * Unknown paths go to the catch-all 404 page. Checking here, before rendering starts, is what
 * gives them a real 404 status: dynamic pages read their slug after the response has begun.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { locale, path, prefixed } = splitLocale(pathname);
  const cleanPath = path.length > 1 ? path.replace(/\/+$/, "") : path;

  if (prefixed && locale === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = cleanPath;
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = known.has(cleanPath) ? `/${locale}${cleanPath === "/" ? "" : cleanPath}` : `/${locale}/__not-found`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except Next.js internals, metadata files and static assets (anything with a dot).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
