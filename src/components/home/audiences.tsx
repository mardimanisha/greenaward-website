import Image from "next/image";

import { ActionLink } from "@/components/shared/action-link";
import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import type { ImageRef, Link } from "@/types/content";

interface Audience {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  image: ImageRef;
  action: Link;
}

/** Option 2's lighter cards: entry points for Certificate Holders and Incentive Providers. */
export function Audiences({ eyebrow, title, items }: { eyebrow: string; title: string; items: Audience[] }) {
  return (
    <Section aria-label={title}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <Card key={item.title} className="grid gap-0 overflow-hidden rounded-2xl py-0 ring-border sm:grid-cols-[44%_1fr]">
              <div className="relative min-h-52">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 44vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col p-7">
                <p className="text-[11.5px] font-bold tracking-[0.12em] text-ocean uppercase">{item.eyebrow}</p>
                <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
                <ul className="mt-4 mb-6 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ActionLink link={item.action} variant="outline-navy" size="lg" className="mt-auto h-11 self-start px-4" />
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
