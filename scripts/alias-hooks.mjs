// Resolves the "@/…" import alias (tsconfig paths) for scripts run directly with Node.
const src = new URL("../src/", import.meta.url);

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const base = new URL(specifier.slice(2), src).href;
    for (const candidate of [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`, base]) {
      try {
        return await nextResolve(candidate, context);
      } catch {
        // try the next extension
      }
    }
  }
  return nextResolve(specifier, context);
}
