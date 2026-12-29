import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import { Link } from "@/i18n/link";
import { icons, type IconName } from "@/lib/icons";
import type { ImageRef, Link as LinkType } from "@/types/content";

interface HeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageRef;
  actions: (LinkType & { icon: IconName })[];
}

/**
 * One fixed message over a full-width photo, no carousel.
 * The Seagoing and Inland buttons are identical: neither sector comes first.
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
        <h1 className="mt-5 max-w-2xl text-[2.15rem] sm:text-[2.6rem] leading-[1.06] font-bold text-white md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-sky/90 md:text-xl">{description}</p>
        <div className="mt-9 grid max-w-[565px] gap-3 sm:grid-cols-2">
          {actions.map((action) => {
            const Icon = icons[action.icon];
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group inline-flex min-h-14 items-center gap-2.5 rounded-[4px] bg-white px-5 text-base font-medium text-navy transition-colors duration-200 hover:bg-sky focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                {action.label}
                <ArrowRight className="ml-auto size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
