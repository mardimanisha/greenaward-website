"use client";

import Image from "next/image";

import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/client";
import { Link } from "@/i18n/link";
import { cn } from "@/lib/utils";

const { logo } = siteConfig;

/** Option 1's logo: large and unboxed (84px high on desktop). It shrinks a little once the page scrolls. */
export function HeaderLogo({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Link href="/" aria-label={t("{name}, home", { name: siteConfig.name })} className={cn("relative z-20 shrink-0", className)}>
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        priority
        sizes="120px"
        className="h-[60px] w-auto transition-[height] duration-300 lg:h-[84px] lg:group-data-[scrolled=true]/header:h-[58px]"
      />
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} sizes="150px" className={cn("h-auto w-36", className)} />;
}
