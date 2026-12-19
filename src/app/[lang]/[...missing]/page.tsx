import { notFound } from "next/navigation";

/**
 * Catches every URL no route matches, so the 404 page renders inside the site layout in the
 * visitor's language. The proxy also sends unknown slugs here. notFound() runs before any URL data
 * is read, so the response keeps its 404 status.
 */
export function generateStaticParams() {
  return [{ missing: ["__not-found"] }];
}

export default function Missing(): never {
  notFound();
}
