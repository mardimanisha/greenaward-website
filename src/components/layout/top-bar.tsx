import { LogIn, Mail, Phone, Search } from "lucide-react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LinkMenu } from "@/components/layout/link-menu";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { localizePath } from "@/i18n/config";
import { Link } from "@/i18n/link";
import { getLocale, getTranslator } from "@/i18n/server";
import type { Link as LinkType } from "@/types/content";

/** Utility bar: contact details, site search, language switch and portal login. */
export async function TopBar({ loginLinks }: { loginLinks: LinkType[] }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslator()]);

  return (
    <div className="bg-navy text-[13px] text-sky">
      <Container className="flex h-10 items-center justify-between gap-4">
        <div className="hidden items-center gap-5 md:flex">
          <Link href="/contact" className="hover:text-white">
            {t("Contact")}
          </Link>
          <a href={siteConfig.contact.phoneHref} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-1.5 hover:text-white">
            <Mail className="size-3.5" aria-hidden="true" />
            {siteConfig.contact.email}
          </a>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <form action={localizePath("/search", locale)} role="search" className="relative hidden sm:block">
            <label htmlFor="site-search" className="sr-only">
              {t("Search the website")}
            </label>
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder={t("Search the website…")}
              className="h-7 w-52 rounded-full bg-white/10 pr-8 pl-3.5 text-[13px] text-white placeholder:text-sky/70 focus:bg-white/15 focus:ring-2 focus:ring-ocean focus:outline-none"
            />
            <button type="submit" className="absolute top-1/2 right-2.5 -translate-y-1/2 text-sky hover:text-white" aria-label={t("Search")}>
              <Search className="size-3.5" />
            </button>
          </form>

          <LanguageSwitcher />

          <LinkMenu
            label={t("Login")}
            links={loginLinks}
            variant="inverse"
            size="xs"
            className="h-7 rounded-full px-3 text-[13px] font-semibold"
            icon={<LogIn data-icon="inline-start" aria-hidden="true" />}
          />
        </div>
      </Container>
    </div>
  );
}
