import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * The prominent logo tile from Option 1: a white card that hangs below the header bar.
 */
export function LogoTile({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, home`}
      className={cn(
        "relative z-20 flex h-[76px] w-24 shrink-0 items-center justify-center self-start rounded-b-xl bg-white shadow-[0_10px_26px_rgb(0_55_103/0.18)] lg:h-[104px] lg:w-[138px]",
        className,
      )}
    >
      <Image src={siteConfig.logo.src} alt={siteConfig.logo.alt} width={1400} height={1043} priority className="h-auto w-[82px] lg:w-[118px]" />
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return <Image src={siteConfig.logo.src} alt={siteConfig.logo.alt} width={1400} height={1043} className={cn("h-auto w-28", className)} />;
}
