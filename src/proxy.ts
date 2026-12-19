import { NextResponse, type NextRequest } from "next/server";

import { getAllPaths } from "@/lib/routes";

const known = new Set(getAllPaths());

/**
 * Dynamic pages read their slug inside <Suspense>, after the response has started streaming, so a
 * missing slug would render the not-found page with status 200. Checking the slug here first
 * gives search engines and analytics a real 404.
 */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (known.has(path) || path === "/inland/programmes") return;
  // No route matches this path, so Next.js renders app/not-found.tsx with a 404 status.
  return NextResponse.rewrite(new URL("/__not-found", request.url));
}

export const config = {
  matcher: ["/seagoing/:slug+", "/inland/:slug+", "/organisation/:slug+", "/news/:slug+", "/legal/:slug+"],
};
