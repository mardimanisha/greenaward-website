import { Mail, MapPin, Phone } from "lucide-react";

import { LogoMark } from "@/components/layout/logo";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/link";
import { getTranslator } from "@/i18n/server";
import { getNavigation } from "@/lib/content";

const { contact } = siteConfig;

/** Three rows on the same left and right edge: site links, contact details, legal. */
export async function SiteFooter() {
  const [{ footerColumns, legalLinks, simpleNav }, t] = await Promise.all([getNavigation(), getTranslator()]);
  return (
    <footer className="border-t-4 border-lime bg-white text-sm">
      <Container>
        {/* The first column starts and the last one ends on the page's content edges. */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-4 lg:grid-cols-[minmax(0,17rem)_repeat(4,auto)] lg:justify-between lg:py-14">
          <div className="col-span-full lg:col-span-1">
            <LogoMark className="w-32" />
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">{t(siteConfig.description)}</p>
          </div>
          {footerColumns.map((column, index) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-xs leading-5 font-bold tracking-[0.12em] uppercase">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {(index === footerColumns.length - 1 ? [...column.links, ...simpleNav] : column.links).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate hover:text-navy">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <address className="flex flex-col gap-x-8 gap-y-3 border-t border-border py-5 text-slate not-italic md:flex-row md:items-center">
          <a href={contact.mapHref} target="_blank" rel="noopener" title={t("Open in Google Maps")} className="flex items-center gap-2 hover:text-navy md:mr-auto">
            <MapPin className="size-4 shrink-0 text-ocean" aria-hidden="true" />
            {contact.address.map((line) => t(line)).join(", ")}
          </a>
          <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-navy">
            <Phone className="size-4 shrink-0 text-ocean" aria-hidden="true" />
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-navy">
            <Mail className="size-4 shrink-0 text-ocean" aria-hidden="true" />
            {contact.email}
          </a>
        </address>

        <div className="flex flex-col gap-3 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {siteConfig.copyrightYear} {siteConfig.legalName}
          </span>
          <ul className="flex gap-6" aria-label={t("Legal")}>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-navy">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
