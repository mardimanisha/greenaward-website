import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import { Link } from "@/i18n/link";
import { icons, type IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { ImageRef, Link as LinkType } from "@/types/content";

interface HeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageRef;
  actions: (LinkType & { icon: IconName })[];
}

/**
 * Option 1's institutional hero: one fixed message, no carousel. The Seagoing / Inland
 * buttons follow Option 2: large, square-cornered, an icon before the label, the first
 * solid white and the second outlined.
 */
export function Hero({ eyebrow, title, description, image, actions }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-navy-deep pb-24 text-white lg:min-h-[640px]">
      <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="-z-10 object-cover object-[center_60%]" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/95 via-navy-deep/70 to-navy-deep/40 md:bg-gradient-to-r md:from-navy-deep/95 md:via-navy-deep/75 md:to-navy-deep/10"
        aria-hidden="true"
      />
      <Container className="pt-14">
        <Eyebrow tone="lime">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-2xl text-[2.6rem] leading-[1.06] font-bold text-white md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-sky/90 md:text-xl">{description}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {actions.map((action, index) => {
            const Icon = icons[action.icon];
            return (
              <Link
                key={action.href}
                href={action.href}
                className={cn(
                  "group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-[4px] border px-[26px] text-base font-medium transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none sm:justify-start",
                  index === 0
                    ? "border-transparent bg-white text-navy hover:bg-sky"
                    : "border-white/55 bg-white/[0.06] text-white hover:bg-white hover:text-navy",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {action.label}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
