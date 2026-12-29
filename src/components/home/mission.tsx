import { ActionLink } from "@/components/shared/action-link";
import { Container, Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import { icons, type IconName } from "@/lib/icons";
import type { Link } from "@/types/content";

interface MissionProps {
  eyebrow: string;
  statement: { text: string; strong?: boolean }[];
  action: Link;
  pillars: { label: string; icon: IconName }[];
}

/** Option 3's mission: one large centred statement with the three pillars below it. */
export function Mission({ eyebrow, statement, action, pillars }: MissionProps) {
  return (
    <Section aria-label={eyebrow}>
      <Container className="flex flex-col items-center text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <p className="mt-6 max-w-[46rem] text-2xl leading-snug font-light text-balance text-slate md:text-[2.15rem] md:leading-[1.35]">
          {statement.map((part, index) =>
            part.strong ? (
              <strong key={index} className="font-bold text-navy">
                {part.text}
              </strong>
            ) : (
              <span key={index}>{part.text}</span>
            ),
          )}
        </p>
        <ul className="mt-9 flex flex-wrap justify-center gap-3">
          {pillars.map((pillar) => {
            const Icon = icons[pillar.icon];
            return (
              <li key={pillar.label} className="flex items-center gap-3 rounded-full bg-foam py-2 pr-6 pl-2 font-semibold text-navy">
                <span className="grid size-10 place-items-center rounded-full bg-ocean text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {pillar.label}
              </li>
            );
          })}
        </ul>
        <ActionLink link={action} variant="outline-navy" className="mt-9" />
      </Container>
    </Section>
  );
}
