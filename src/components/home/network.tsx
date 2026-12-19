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

/**
 * New section from feedback 2.3: global network map with key figures, fed by the directory.
 * The heading runs across the full width so it reads on one line; the text, figures and
 * map sit side by side below it.
 */
export function Network({
  eyebrow,
  title,
  description,
  figures,
  action,
}: NetworkProps) {
  return (
    <Section tone="foam" aria-label={eyebrow}>
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          className="max-w-none"
        />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_2.1fr]">
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
            <dl className="my-8 grid grid-cols-2 gap-3.5">
              {figures.map((figure) => (
                <div
                  key={figure.label}
                  className="rounded-2xl bg-white p-5 shadow-soft"
                >
                  <dt className="sr-only">{figure.label}</dt>
                  <dd>
                    <span className="block text-3xl font-bold text-navy">
                      {figure.value.replace("+", "")}
                      {figure.value.includes("+") && (
                        <span className="text-lime">+</span>
                      )}
                    </span>
                    <span className="text-[13px] text-muted-foreground">
                      {figure.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <ActionLink link={action} />
          </div>
          <NetworkMap />
        </div>
      </Container>
    </Section>
  );
}
