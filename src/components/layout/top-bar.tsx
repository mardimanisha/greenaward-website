import { LogIn, Mail, Phone, Search } from "lucide-react";
import Link from "next/link";

import { LinkMenu } from "@/components/layout/link-menu";
import { Container } from "@/components/shared/section";
import { siteConfig } from "@/config/site";
import { loginLinks } from "@/content/navigation";
import { cn } from "@/lib/utils";

/** Utility bar: contact details, site search, language switch and portal login. */
export function TopBar() {
  return (
    <div className="bg-navy text-[13px] text-sky">
      <Container className="flex h-10 items-center justify-between gap-4">
        <div className="hidden items-center gap-5 md:flex">
          <Link href="/contact" className="hover:text-white">
            Contact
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
          <form action="/search" role="search" className="relative hidden sm:block">
            <label htmlFor="site-search" className="sr-only">
              Search the website
            </label>
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="Search the website…"
              className="h-7 w-52 rounded-full bg-white/10 pr-8 pl-3.5 text-[13px] text-white placeholder:text-sky/70 focus:bg-white/15 focus:ring-2 focus:ring-ocean focus:outline-none"
            />
            <button type="submit" className="absolute top-1/2 right-2.5 -translate-y-1/2 text-sky hover:text-white" aria-label="Search">
              <Search className="size-3.5" />
            </button>
          </form>

          <ul className="flex items-center gap-0.5" aria-label="Language">
            {siteConfig.languages.map((language) => (
              <li key={language.code}>
                <span
                  lang={language.code}
                  aria-current={language.code === "en" ? "true" : undefined}
                  aria-disabled={!language.available || undefined}
                  title={language.available ? undefined : "Coming with the CMS translation workflow"}
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold",
                    language.code === "en" ? "bg-white text-navy" : "text-sky/60",
                  )}
                >
                  {language.label}
                </span>
              </li>
            ))}
          </ul>

          <LinkMenu
            label="Login"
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
