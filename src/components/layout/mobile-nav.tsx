"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/i18n/client";
import { Link } from "@/i18n/link";
import type { Link as LinkType, NavSection } from "@/types/content";

interface MobileNavProps {
  sections: NavSection[];
  links: LinkType[];
  applyLinks: LinkType[];
  loginLinks: LinkType[];
}

/** The same five sections as the desktop menu, as an accordion in a slide-in sheet. */
export function MobileNav({ sections, links, applyLinks, loginLinks }: MobileNavProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-lg" className="ml-auto size-11 xl:hidden" aria-label={t("Open menu")}>
          <Menu className="size-5 text-navy" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="text-navy">{t("Menu")}</SheetTitle>
          <SheetDescription className="sr-only">{t("Site navigation")}</SheetDescription>
        </SheetHeader>

        <nav aria-label={t("Mobile")} className="px-4">
          <Accordion type="single" collapsible>
            {sections.map((section) => (
              <AccordionItem key={section.id} value={section.id}>
                <AccordionTrigger className="text-base font-semibold text-navy">{section.label}</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1 pb-2">
                    {section.groups
                      .flatMap((group) => group.items)
                      .map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} onClick={close} className="block rounded-md px-2 py-2 text-[15px] text-foreground hover:bg-muted">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b">
                <Link href={link.href} onClick={close} className="block py-4 text-base font-semibold text-navy">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 p-4">
          <p className="text-xs font-bold tracking-[0.12em] text-ocean uppercase">{t("Apply")}</p>
          {applyLinks.map((link) => (
            <Button key={link.href} asChild variant="ocean" size="xl" className="h-auto w-full flex-col items-start gap-0.5 py-2.5">
              <Link href={link.href} onClick={close}>
                {link.label}
                <span className="text-xs font-normal opacity-80">{link.description}</span>
              </Link>
            </Button>
          ))}
          <Separator className="my-2" />
          <p className="text-xs font-bold tracking-[0.12em] text-ocean uppercase">{t("Login")}</p>
          {loginLinks.map((link) => (
            <Button key={link.label} asChild variant="outline-navy" size="xl" className="w-full justify-start">
              <Link href={link.href} onClick={close}>
                {link.label}
              </Link>
            </Button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
