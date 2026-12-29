"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { splitLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { Link } from "@/i18n/link";
import { cn } from "@/lib/utils";
import type { Link as LinkType, NavSection } from "@/types/content";

interface MainNavProps {
  sections: NavSection[];
  links: LinkType[];
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const itemClass =
  "relative h-auto before:absolute before:inset-x-0 before:top-full before:h-5 before:content-[''] whitespace-nowrap bg-transparent px-2.5 py-2 text-[15px] xl:px-3 font-semibold text-navy hover:bg-transparent hover:text-ocean focus:bg-transparent data-open:bg-transparent data-open:text-ocean data-[active=true]:text-ocean after:absolute after:inset-x-3 after:-bottom-1 after:h-0.5 after:scale-x-0 after:bg-lime after:transition-transform data-open:after:scale-x-100 data-[active=true]:after:scale-x-100";

/** Desktop navigation (from 1280px, so the longer German and French labels fit): one mega panel per section, built from the navigation content. */
export function MainNav({ sections, links }: MainNavProps) {
  const { t } = useI18n();
  const { path: pathname } = splitLocale(usePathname());

  return (
    <NavigationMenu className="static hidden xl:flex [&>div:last-child]:right-0 [&>div:last-child]:justify-end" aria-label={t("Main")}>
      <NavigationMenuList className="gap-1">
        {sections.map((section) => (
          <NavigationMenuItem key={section.id}>
            <NavigationMenuTrigger className={itemClass} data-active={isActive(pathname, section.href)}>
              {section.label}
            </NavigationMenuTrigger>
            <NavigationMenuContent className="p-0 md:w-[940px]">
              <MegaPanel section={section} />
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        {links.map((link) => (
          <NavigationMenuItem key={link.href}>
            <NavigationMenuLink asChild data-active={isActive(pathname, link.href)}>
              <Link href={link.href} className={cn(itemClass, "rounded-none p-0 px-3 py-2")}>
                {link.label}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MegaPanel({ section }: { section: NavSection }) {
  return (
    <div className="overflow-hidden rounded-lg">
      <div className="grid grid-cols-[1.25fr_repeat(3,1fr)]">
        <div className="bg-foam p-6">
          <div className="relative mb-4 h-28 overflow-hidden rounded-lg">
            <Image src={section.intro.image.src} alt={section.intro.image.alt} fill sizes="240px" className="object-cover" />
          </div>
          <p className="text-[11px] font-bold tracking-[0.12em] text-ocean uppercase">{section.intro.eyebrow}</p>
          <p className="mt-1.5 text-[15px] leading-snug font-bold text-navy">{section.intro.title}</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{section.intro.description}</p>
        </div>
        {section.groups.map((group) => (
          <div key={group.title} className="border-l border-border p-6">
            <p className="mb-3 text-[11px] font-bold tracking-[0.12em] text-ocean uppercase">{group.title}</p>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.href}>
                  <NavigationMenuLink asChild>
                    <Link href={item.href} className="-mx-2 flex-col items-start gap-0.5 px-2 py-2">
                      <span className="text-[15px] font-semibold text-navy">{item.label}</span>
                      {item.description && <span className="text-[13px] leading-snug text-muted-foreground">{item.description}</span>}
                    </Link>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4 bg-navy px-6 py-3.5 text-[13.5px] text-sky">
        <span>{section.footer.text}</span>
        <NavigationMenuLink asChild>
          <Link href={section.footer.cta.href} className="flex-row gap-1.5 p-0 font-semibold text-white hover:bg-transparent hover:text-lime-bright focus:bg-transparent">
            {section.footer.cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </NavigationMenuLink>
      </div>
    </div>
  );
}
