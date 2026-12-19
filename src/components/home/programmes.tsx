import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/link";
import type { ImageRef, Link as LinkType } from "@/types/content";

interface ProgrammePanel {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageRef;
  primary: LinkType;
  links: LinkType[];
}

interface ProgrammesProps {
  eyebrow: string;
  title: string;
  description: string;
  items: ProgrammePanel[];
}

/**
 * Option 3's equal, photo-led panels so Seagoing and Inland get the same weight.
 * As in Option 3, the whole panel is clickable (through its main button) and on hover
 * it lifts, the photo slowly zooms and the button's arrow slides forward.
 */
export function Programmes({ eyebrow, title, description, items }: ProgrammesProps) {
  return (
    <Section spacing="none" className="pt-20 md:pt-28" aria-label={title}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      </Container>
      <div className="mt-12 grid md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="group relative isolate flex min-h-[420px] items-end overflow-hidden text-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:-translate-y-1 hover:shadow-[0_4px_8px_rgb(0_55_103/0.06),0_24px_48px_rgb(0_55_103/0.14)] md:min-h-[500px] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#001e3c]/95 via-[#001e3c]/40 to-transparent" aria-hidden="true" />
            {/* Makes the whole panel clickable; keyboard and screen-reader users get the main button below. */}
            <Link href={item.primary.href} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
            <div className="pointer-events-none relative p-7 md:p-10 xl:p-12">
              <p className="text-xs font-bold tracking-[0.14em] text-lime-bright uppercase">{item.eyebrow}</p>
              <h3 className="mt-2 text-3xl font-bold text-white md:text-[2.4rem]">{item.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-sky/90">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-2.5 xl:flex-nowrap">
                <Button
                  asChild
                  variant="inverse"
                  className="pointer-events-auto h-10 rounded-full px-4 font-semibold group-hover:bg-sky"
                >
                  <Link href={item.primary.href}>
                    {item.primary.label}
                    <ArrowRight data-icon="inline-end" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
                {item.links.map((link) => (
                  <Button key={link.href} asChild variant="outline-inverse" className="pointer-events-auto h-10 rounded-full bg-white/10 px-4 backdrop-blur-sm">
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
