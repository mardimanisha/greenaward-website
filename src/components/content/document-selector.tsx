"use client";

import { useState } from "react";

import { DocumentList } from "@/components/content/document-list";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useI18n } from "@/i18n/client";
import type { DocumentRef } from "@/types/content";

interface DocumentSelectorProps {
  programmes: { slug: string; name: string }[];
  documents: DocumentRef[];
}

/** Programme selector for Inland Requirements & Tariffs (feedback 2.1). */
export function DocumentSelector({ programmes, documents }: DocumentSelectorProps) {
  const { t } = useI18n();
  const [programme, setProgramme] = useState(programmes[0]?.slug ?? "");
  const visible = documents.filter((doc) => doc.programme === programme);

  return (
    <div className="space-y-5">
      <ToggleGroup
        type="single"
        value={programme}
        onValueChange={(value) => value && setProgramme(value)}
        variant="outline"
        aria-label={t("Certification programme")}
        className="flex-wrap"
      >
        {programmes.map((item) => (
          <ToggleGroupItem key={item.slug} value={item.slug} className="h-10 px-4 font-semibold data-[state=on]:bg-navy data-[state=on]:text-white">
            {item.name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <DocumentList documents={visible} />
    </div>
  );
}
