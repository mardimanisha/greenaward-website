import { ActionLink } from "@/components/shared/action-link";
import { IconBadge } from "@/components/shared/icon-badge";
import { Container, Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import type { FeatureItem, Link } from "@/types/content";

interface MissionProps {
  eyebrow: string;
  statement: { text: string; strong?: boolean }[];
  action: Link;
  pillars: FeatureItem[];
}

/** Option 3's mission statement and three pillars, set on Option 1's navy contrast band. */
export function Mission({ eyebrow, statement, action, pillars }: MissionProps) {
  return (
    <Section tone="navy" className="overflow-hidden" aria-label={eyebrow}>
      <div className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full border-[80px] border-white/[0.04]" aria-hidden="true" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <Eyebrow tone="inverse">{eyebrow}</Eyebrow>
          <p className="mt-5 text-2xl leading-snug font-light text-sky md:text-[1.9rem] md:leading-[1.45]">
            {statement.map((part, index) =>
              part.strong ? (
                <strong key={index} className="font-bold text-white">
                  {part.text}
                </strong>
              ) : (
                <span key={index}>{part.text}</span>
              ),
            )}
          </p>
          <ActionLink link={action} variant="outline-inverse" className="mt-8" />
        </div>
        <ul className="grid gap-4">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-6">
              <IconBadge name={pillar.icon} tone="lime" className="size-12" />
              <div>
                <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-sky/80">{pillar.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
