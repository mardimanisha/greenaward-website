import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ApplicationForm } from "@/components/forms/application-form";
import { PageHero } from "@/components/shared/page-hero";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/i18n/metadata";
import { getTranslator } from "@/i18n/server";
import { getForm, getFormSlugs } from "@/lib/content";

export function generateStaticParams() {
  return getFormSlugs().map((form) => ({ form }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/apply/[form]">): Promise<Metadata> {
  const { form: slug } = await params;
  const form = await getForm(slug);
  return form ? pageMetadata({ path: `/apply/${slug}`, title: form.title, description: form.summary }) : {};
}

async function ApplyView({ slug }: { slug: string }) {
  const [form, t] = await Promise.all([getForm(slug), getTranslator()]);
  if (!form) notFound();
  return (
    <>
      <PageHero
        eyebrow={form.eyebrow}
        title={form.title}
        summary={form.summary}
        image={form.image}
        breadcrumbs={[
          { label: t("Home"), href: "/" },
          { label: form.title, href: `/apply/${slug}` },
        ]}
      />
      <Container className="grid items-start gap-10 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        {/* The form reads the URL to preselect a programme. */}
        <Suspense fallback={<div className="min-h-[520px] rounded-2xl border border-border bg-white" />}>
          <ApplicationForm form={form} />
        </Suspense>
        <aside className="rounded-2xl bg-foam p-6">
          <h2 className="text-lg font-bold">{t("What happens next")}</h2>
          <ol className="mt-4 space-y-4">
            {form.next.map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ocean text-sm font-bold text-white">{index + 1}</span>
                <span className="text-[15px] leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
            {t("Need help? Call or email us.")}
            <a href={siteConfig.contact.phoneHref} className="mt-1 block font-semibold text-navy hover:text-ocean">
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="block font-semibold text-navy hover:text-ocean">
              {siteConfig.contact.email}
            </a>
          </p>
        </aside>
      </Container>
    </>
  );
}

export default function Page({ params }: PageProps<"/[lang]/apply/[form]">) {
  return <Suspense fallback={<PageSkeleton />}>{params.then(({ form }) => <ApplyView slug={form} />)}</Suspense>;
}
