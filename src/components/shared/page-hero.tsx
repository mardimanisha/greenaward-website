import { ChevronRight } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/section-heading";
import { Link } from "@/i18n/link";
import { getTranslator } from "@/i18n/server";
import type { ImageRef, Link as LinkType } from "@/types/content";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  summary: string;
  image?: ImageRef;
  breadcrumbs: LinkType[];
  children?: React.ReactNode;
}

/** Navy header used by every inner page; an optional photo sits behind a navy gradient. */
export async function PageHero({ eyebrow, title, summary, image, breadcrumbs, children }: PageHeroProps) {
  const t = await getTranslator();
  return (
    <header className="relative overflow-hidden bg-navy text-white">
      {image && (
        <>
          <Image src={image.src} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" aria-hidden="true" />
        </>
      )}
      <Container className="relative py-14 md:py-20">
        <nav aria-label={t("Breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sky/75">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.href} className="flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {index < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Eyebrow tone="lime" className="mt-6">
          {eyebrow}
        </Eyebrow>
        <h1 className="mt-3 max-w-3xl text-3xl wrap-break-word sm:text-4xl leading-tight font-bold text-white md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sky/90">{summary}</p>
        {children}
      </Container>
    </header>
  );
}
