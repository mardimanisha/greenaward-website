import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Link } from "@/i18n/link";
import { icons, type IconName } from "@/lib/icons";
import type { ImageRef, Link as LinkType } from "@/types/content";

interface Audience {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  image: ImageRef;
  icon: IconName;
  action: LinkType;
}

/**
 * Option 2's "Two ways to take part": two open white cards, photo on top with an
 * icon badge on its edge, then the text, the points and a solid blue button.
 * Spacing is kept tight so that, on a typical desktop screen, the whole section fits in
 * one screen below the sticky menu bar without cropping the photos.
 */
export function Audiences({ eyebrow, title, items }: { eyebrow: string; title: string; items: Audience[] }) {
  return (
    <Section tone="foam" spacing="none" className="py-12" aria-label={title}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_55_103/0.06),0_6px_18px_rgb(0_55_103/0.07)] transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_4px_8px_rgb(0_55_103/0.06),0_24px_48px_rgb(0_55_103/0.14)]"
              >
                <div className="relative aspect-[16/10] bg-gradient-to-b from-[#0a6fb0] to-navy">
                  <div className="absolute inset-0 overflow-hidden">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1280px) 610px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <span className="absolute -bottom-5 left-4 grid size-11 place-items-center rounded-lg bg-white text-ocean shadow-[0_1px_2px_rgb(0_55_103/0.06),0_6px_18px_rgb(0_55_103/0.07)]">
                    <Icon className="size-[22px]" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 px-6 pt-7 pb-5">
                  <p className="text-[10.5px] font-bold tracking-[0.1em] text-ocean uppercase">{item.eyebrow}</p>
                  <h3 className="text-lg leading-tight font-bold">{item.title}</h3>
                  <p className="text-[14.2px] leading-snug text-muted-foreground">{item.description}</p>
                  <ul className="mt-0.5 mb-2 grid gap-1 text-sm leading-snug">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-[6px] size-1.5 shrink-0 rounded-full bg-ocean" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={item.action.href}
                    className="group/btn mt-auto inline-flex min-h-11 items-center gap-2.5 self-start rounded-[4px] bg-ocean px-[22px] text-[14.5px] font-medium text-white shadow-[0_8px_20px_-8px_rgb(0_129_197/0.6)] transition-colors hover:bg-ocean-deep focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none"
                  >
                    {item.action.label}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
