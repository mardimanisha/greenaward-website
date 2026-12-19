import { NetworkMap } from "@/components/map/network-map";
import { ActionLink } from "@/components/shared/action-link";
import { Container, Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Link } from "@/types/content";

interface NetworkProps {
  eyebrow: string;
  title: string;
  description: string;
  figures: { value: string; label: string }[];
  action: Link;
}

/** New section from feedback 2.3: global network map with key figures, fed by the directory. */
export function Network({ eyebrow, title, description, figures, action }: NetworkProps) {
  return (
    <Section tone="foam" aria-label={eyebrow}>
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_2.1fr]">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <dl className="my-8 grid grid-cols-2 gap-3.5">
            {figures.map((figure) => (
              <div key={figure.label} className="rounded-2xl bg-white p-5 shadow-soft">
                <dt className="sr-only">{figure.label}</dt>
                <dd>
                  <span className="block text-3xl font-bold text-navy">
                    {figure.value.replace("+", "")}
                    {figure.value.includes("+") && <span className="text-lime">+</span>}
                  </span>
                  <span className="text-[13px] text-muted-foreground">{figure.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <ActionLink link={action} />
        </div>
        <NetworkMap />
      </Container>
    </Section>
  );
}
