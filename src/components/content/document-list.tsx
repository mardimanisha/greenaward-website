"use client";

import { ArrowRight, Download, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/i18n/client";
import { Link } from "@/i18n/link";
import type { DocumentRef } from "@/types/content";

/** Documents from the central library. A document without a file yet is shown as "coming soon". */
export function DocumentList({ documents }: { documents: DocumentRef[] }) {
  const { t } = useI18n();
  if (documents.length === 0) {
    return <p className="rounded-xl bg-foam p-5 text-muted-foreground">{t("No documents for this selection yet.")}</p>;
  }
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
      {documents.map((doc) => {
        const isForm = doc.kind === "form";
        return (
          <li key={doc.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <span className="flex size-10 items-center justify-center rounded-lg bg-sky text-navy">
              <FileText className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-navy">{doc.title}</span>
              <span className="text-sm text-muted-foreground">
                {doc.version} · {doc.format}
              </span>
            </span>
            {doc.href ? (
              <Link href={doc.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean hover:underline">
                {isForm ? t("Open form") : t("Download")}
                {isForm ? <ArrowRight className="size-4" aria-hidden="true" /> : <Download className="size-4" aria-hidden="true" />}
              </Link>
            ) : (
              <Badge variant="outline" className="text-muted-foreground">
                {t("File coming soon")}
              </Badge>
            )}
          </li>
        );
      })}
    </ul>
  );
}
