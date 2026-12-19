import Image from "next/image";

import { ActionLink } from "@/components/shared/action-link";
import { Container } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import type { ImageRef, Link } from "@/types/content";

interface HeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageRef;
  actions: Link[];
}

/** Option 1's institutional hero: one fixed message, no carousel, equal Seagoing / Inland buttons. */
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
          {actions.map((action) => (
            <ActionLink key={action.href} link={action} variant="inverse" />
          ))}
        </div>
      </Container>
    </section>
  );
}
