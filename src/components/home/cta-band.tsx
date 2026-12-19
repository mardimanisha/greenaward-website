import Image from "next/image";

import { ActionLink } from "@/components/shared/action-link";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { Container } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import type { Link } from "@/types/content";

interface CtaBandProps {
  eyebrow: string;
  title: string;
  description: string;
  actions: Link[];
}

/** Closing call to action (Option 1). The certificate-number field is left out pending the client's answer. */
export function CtaBand({ eyebrow, title, description, actions }: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-16 text-white md:py-20">
      <Image src="/images/container-port.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_400px]">
        <div>
          <Eyebrow tone="lime">{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-sky/90">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {actions.map((action, index) => (
              <ActionLink key={action.href} link={action} variant={index === 0 ? "inverse" : "outline-inverse"} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-sm">
          <NewsletterForm />
        </div>
      </Container>
    </section>
  );
}
