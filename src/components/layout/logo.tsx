"use client";

import Image from "next/image";

import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/client";
import { Link } from "@/i18n/link";
import { cn } from "@/lib/utils";

/**
 * The logo tile from Options 1 and 2: a white card that hangs below the menu bar.
 * Sizes follow Option 2 (84 × 94px); once the page scrolls it shrinks into the bar.
 */
export function LogoTile({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Link
      href="/"
      aria-label={t("{name}, home", { name: siteConfig.name })}
      className={cn(
        "relative z-20 flex h-[86px] w-[76px] shrink-0 items-center justify-center self-start rounded-b-[14px] bg-white p-2 shadow-[0_4px_8px_rgb(0_55_103/0.06),0_24px_48px_rgb(0_55_103/0.14)] transition-all duration-300 lg:h-[94px] lg:w-[84px]",
        "group-data-[scrolled=true]/header:mt-[5px] group-data-[scrolled=true]/header:size-[62px] group-data-[scrolled=true]/header:rounded-[10px] group-data-[scrolled=true]/header:shadow-none",
        className,
      )}
    >
      <Image src={siteConfig.logo.src} alt={siteConfig.logo.alt} width={1400} height={1043} priority className="size-full object-contain" />
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return <Image src={siteConfig.logo.src} alt={siteConfig.logo.alt} width={1400} height={1043} className={cn("h-auto w-28", className)} />;
}
