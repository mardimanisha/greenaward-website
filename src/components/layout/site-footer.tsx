import { LogoMark } from "@/components/layout/logo";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/link";
import { getTranslator } from "@/i18n/server";
import { getNavigation } from "@/lib/content";

export async function SiteFooter() {
  const [{ footerColumns, legalLinks, simpleNav }, t] = await Promise.all([getNavigation(), getTranslator()]);
  return (
    <footer className="border-t-4 border-lime bg-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <LogoMark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{t(siteConfig.description)}</p>
          <address className="mt-4 text-sm leading-relaxed text-muted-foreground not-italic">
            {siteConfig.contact.address.map((line) => (
              <span key={line} className="block">
                {t(line)}
              </span>
            ))}
            <a href={siteConfig.contact.phoneHref} className="mt-2 block hover:text-navy">
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="block hover:text-navy">
              {siteConfig.contact.email}
            </a>
          </address>
        </div>
        {footerColumns.map((column, index) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-3 text-xs font-bold tracking-[0.12em] uppercase">{column.title}</h2>
            <ul className="space-y-2">
              {(index === footerColumns.length - 1 ? [...column.links, ...simpleNav] : column.links).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate hover:text-navy">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="flex flex-col gap-3 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {siteConfig.copyrightYear} {siteConfig.legalName}
        </span>
        <ul className="flex gap-4" aria-label={t("Legal")}>
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-navy">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
