import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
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

/** Option 3's equal, photo-led panels so Seagoing and Inland get the same weight. */
export function Programmes({ eyebrow, title, description, items }: ProgrammesProps) {
  return (
    <Section spacing="none" className="pt-20 md:pt-28" aria-label={title}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      </Container>
      <div className="mt-12 grid md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="group relative isolate flex min-h-[420px] items-end overflow-hidden text-white md:min-h-[500px]">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#001e3c]/95 via-[#001e3c]/40 to-transparent" aria-hidden="true" />
            <div className="max-w-xl p-7 md:p-12">
              <p className="text-xs font-bold tracking-[0.14em] text-lime-bright uppercase">{item.eyebrow}</p>
              <h3 className="mt-2 text-3xl font-bold text-white md:text-[2.4rem]">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-sky/90">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button asChild variant="inverse" className="h-10 rounded-full px-4 font-semibold">
                  <Link href={item.primary.href}>
                    {item.primary.label}
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </Link>
                </Button>
                {item.links.map((link) => (
                  <Button key={link.href} asChild variant="outline-inverse" className="h-10 rounded-full bg-white/10 px-4 backdrop-blur-sm">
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
