import Image from "next/image";

import { ActionLink } from "@/components/shared/action-link";
import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import type { ImageRef, Link } from "@/types/content";

interface FeaturedProps {
  eyebrow: string;
  title: string;
  items: { eyebrow: string; title: string; description: string; image: ImageRef; action: Link }[];
}

/** Option 3's featured content: wide rows with image and text that swap sides, one per sector. */
export function Featured({ eyebrow, title, items }: FeaturedProps) {
  return (
    <Section tone="navy" spacing="compact" aria-label={eyebrow}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} tone="inverse" />
        <div className="mt-8 grid gap-5">
          {items.map((item, index) => (
            <article key={item.title} className="grid overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] md:min-h-[260px] md:grid-cols-2">
              <div className={cn("grid place-items-center bg-gradient-to-br from-[#0a6fb0] to-navy p-6", index % 2 === 1 && "md:order-2")}>
                <Image src={item.image.src} alt={item.image.alt} width={520} height={390} sizes="360px" className="h-auto max-h-[220px] w-auto max-w-full rounded-lg" />
              </div>
              <div className="flex flex-col items-start justify-center p-6 md:p-9">
                <p className="text-xs font-bold tracking-[0.12em] text-lime-bright uppercase">{item.eyebrow}</p>
                <h3 className="mt-2 text-2xl leading-snug font-bold text-white">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-sky/85">{item.description}</p>
                <ActionLink link={item.action} variant="inverse" size="xl" className="mt-5 h-11" />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
