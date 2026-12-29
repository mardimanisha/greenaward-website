import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import { Link } from "@/i18n/link";
import { getTranslator } from "@/i18n/server";
import { icons, type IconName } from "@/lib/icons";
import type { ImageRef, Link as LinkType } from "@/types/content";

interface HeroProps {
  eyebrow: string;
  title: string;
  description: string;
  images: { seagoing: ImageRef; inland: ImageRef };
  actions: (LinkType & { icon: IconName })[];
}

/**
 * One fixed message beside two photos, so Seagoing and Inland are both visible from the start.
 * The two buttons are identical: neither sector comes first.
 */
export async function Hero({ eyebrow, title, description, images, actions }: HeroProps) {
  const t = await getTranslator();
  const panels = [
    { label: t("Seagoing"), image: images.seagoing, className: "left-0 w-[58%] [clip-path:polygon(0_0,100%_0,83%_100%,0_100%)] lg:[clip-path:polygon(17%_0,100%_0,83%_100%,0_100%)]", labelClass: "left-5 lg:left-[8%]" },
    { label: t("Inland"), image: images.inland, className: "right-0 w-[51%] [clip-path:polygon(19.5%_0,100%_0,100%_100%,0_100%)]", labelClass: "right-5 lg:right-8" },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep pb-24 text-white lg:flex lg:min-h-[620px] lg:items-center">
      <div className="relative h-56 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[58%]">
        {panels.map((panel) => (
          <div key={panel.label} className={`absolute inset-y-0 ${panel.className}`}>
            <Image src={panel.image.src} alt={panel.image.alt} fill priority sizes="(min-width: 1024px) 34vw, 58vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" aria-hidden="true" />
            <p className={`absolute bottom-4 text-sm font-bold tracking-[0.12em] uppercase lg:bottom-24 ${panel.labelClass}`}>{panel.label}</p>
          </div>
        ))}
      </div>
      <Container className="pt-10 lg:py-16">
        <div className="lg:max-w-[39%]">
          <Eyebrow tone="lime">{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-[2.4rem] leading-[1.08] font-bold text-white md:text-5xl xl:text-[3.2rem]">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-sky/90">{description}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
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
        </div>
      </Container>
    </section>
  );
}
