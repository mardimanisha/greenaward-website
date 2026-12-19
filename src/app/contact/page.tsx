import { Mail, MapPin, Phone, Ship } from "lucide-react";
import type { Metadata } from "next";

import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Green Award office in Rotterdam.",
  alternates: { canonical: "/contact" },
};

const { contact } = siteConfig;

const cards = [
  { icon: MapPin, title: "Visit us", lines: contact.address, href: undefined },
  { icon: Phone, title: "Call us", lines: [contact.phone], href: contact.phoneHref },
  { icon: Mail, title: "General enquiries", lines: [contact.email], href: `mailto:${contact.email}` },
  { icon: Ship, title: "Inland shipping", lines: [contact.inlandEmail], href: `mailto:${contact.inlandEmail}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Green Award"
        summary="Questions about certification, incentives or the organisation? The office in Rotterdam is happy to help."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />
      <Container className="py-12 md:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, lines, href }) => (
            <li key={title} className="rounded-2xl border border-border bg-white p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-sky text-navy">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold">{title}</h2>
              <div className="mt-1.5 text-muted-foreground">
                {lines.map((line) =>
                  href ? (
                    <a key={line} href={href} className="block break-all hover:text-ocean">
                      {line}
                    </a>
                  ) : (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ),
                )}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
