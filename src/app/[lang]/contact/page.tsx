import { Mail, Phone, Ship } from "lucide-react";
import { Suspense } from "react";

import { VisitCard } from "@/components/contact/visit-card";
import { ApplicationForm } from "@/components/forms/application-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getContactForm } from "@/lib/content";

export async function generateMetadata() {
  const t = await getTranslator();
  return pageMetadata({ path: "/contact", title: t("Contact"), description: t("Contact the Green Award office in Rotterdam.") });
}

const { contact } = siteConfig;

export default async function ContactPage() {
  const [form, t] = await Promise.all([getContactForm(), getTranslator()]);
  const cards = [
    { icon: Phone, title: t("Call us"), line: contact.phone, href: contact.phoneHref },
    { icon: Mail, title: t("General enquiries"), line: contact.email, href: `mailto:${contact.email}` },
    { icon: Ship, title: t("Inland shipping"), line: contact.inlandEmail, href: `mailto:${contact.inlandEmail}` },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("Contact")}
        title={t("Contact Green Award")}
        summary={t("Questions about certification, incentives or the organisation? The office in Rotterdam is happy to help.")}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: t("Contact"), href: "/contact" },
        ]}
      />
      <Container className="grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_1.4fr]">
        {/* On large screens the map takes the space that is left, so both columns end at the same height. */}
        <ul className="flex flex-col gap-4">
          <li className="flex flex-1 flex-col rounded-2xl border border-border bg-white p-5">
            <VisitCard lines={contact.address.map((line) => t(line))} />
          </li>
          {cards.map(({ icon: Icon, title, line, href }) => (
            <li key={title} className="flex gap-4 rounded-2xl border border-border bg-white p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky text-navy">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 text-muted-foreground">
                <h2 className="text-lg font-bold">{title}</h2>
                <a href={href} className="block hover:text-ocean">
                  {line}
                </a>
              </div>
            </li>
          ))}
        </ul>
        {/* The form reads the URL to preselect a subject. */}
        <Suspense fallback={<div className="min-h-[560px] rounded-2xl border border-border bg-white" />}>
          <ApplicationForm form={form} />
        </Suspense>
      </Container>
    </>
  );
}
