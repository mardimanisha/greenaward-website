import { ExternalLink, MapPin, Phone } from "lucide-react";
import Image from "next/image";

import { sectorLabels } from "@/content/news";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";
import type { Logo, Provider } from "@/types/content";

/** "https://www.city.yokohama.lg.jp/x" → "www.city.yokohama.lg.jp" */
const shortAddress = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");

/** Everything Green Award publishes about one provider, except contact persons. `title` renders the name. */
export function ProviderDetails({ provider, title }: { provider: Provider; title: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="text-[15px]">
      <CompanyLogo name={provider.name} logo={provider.logo} className="h-16 w-36 text-lg" />
      <div className="mt-4">{title}</div>
      <p className="mt-0.5 text-muted-foreground">{[provider.kind === "port" ? t("Port") : t("Service provider"), provider.country].filter(Boolean).join(" · ")}</p>
      <div className="mt-5 space-y-3">
        {provider.benefits.map(({ sector, lang, items }) => (
          <div key={sector} className="rounded-xl bg-foam p-4">
            <h4 className="text-sm font-bold text-navy">
              {t("Benefit")} · {t(sectorLabels[sector])}
            </h4>
            <ul lang={lang} className="mt-1.5 space-y-1.5 leading-relaxed">
              {items.map((item, index) => (
                <li key={index} className="[overflow-wrap:anywhere]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul className="mt-5 space-y-3">
        {provider.address.length > 0 && (
          <li className="flex gap-3">
            <MapPin className="mt-1 size-4 shrink-0 text-ocean" aria-hidden="true" />
            <span>
              <span className="sr-only">{t("Address")}: </span>
              {provider.address.map((line, index) => (
                <span key={index} className="block">
                  {line}
                </span>
              ))}
            </span>
          </li>
        )}
        {provider.phone.map((number) => (
          <li key={number} className="flex gap-3">
            <Phone className="mt-1 size-4 shrink-0 text-ocean" aria-hidden="true" />
            <span>
              <span className="sr-only">{t("Phone")}: </span>
              {number}
            </span>
          </li>
        ))}
        {provider.website && (
          <li className="flex gap-3">
            <ExternalLink className="mt-1 size-4 shrink-0 text-ocean" aria-hidden="true" />
            <a href={provider.website} target="_blank" rel="noopener noreferrer" className="font-semibold [overflow-wrap:anywhere] text-ocean hover:underline">
              {shortAddress(provider.website)}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}

/** A company's logo, or its initials as long as there is none. */
export function CompanyLogo({ name, logo, className }: { name: string; logo?: Logo; className?: string }) {
  if (logo) {
    return (
      <span className={cn("flex h-11 w-20 shrink-0 items-center", className)}>
        <Image src={logo.src} alt="" width={logo.width} height={logo.height} unoptimized className="max-h-full w-auto max-w-full object-contain" />
      </span>
    );
  }
  const initials = name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <span className={cn("flex h-11 w-20 shrink-0 items-center justify-center rounded-xl bg-sky/60 text-[13px] font-bold text-navy", className)} aria-hidden="true">
      {initials}
    </span>
  );
}
