"use client";

import { Container } from "@/components/shared/section";
import { useI18n } from "@/i18n/client";

/** Fallback shown while a dynamic route reads its URL params during client navigation. */
export function PageSkeleton() {
  const { t } = useI18n();
  return (
    <div aria-busy="true" aria-label={t("Loading page")}>
      <div className="bg-navy">
        <Container className="space-y-4 py-14 md:py-20">
          <div className="h-3 w-40 animate-pulse rounded bg-white/15" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-white/15" />
          <div className="h-5 w-1/2 animate-pulse rounded bg-white/10" />
        </Container>
      </div>
      <Container className="space-y-4 py-14">
        <div className="h-6 w-1/3 animate-pulse rounded bg-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
      </Container>
    </div>
  );
}
