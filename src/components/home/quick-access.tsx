import { ChevronDown } from "lucide-react";

import { IconBadge } from "@/components/shared/icon-badge";
import { Container } from "@/components/shared/section";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { QuickLink } from "@/content/navigation";
import { Link } from "@/i18n/link";
import { getTranslator } from "@/i18n/server";
import { cn } from "@/lib/utils";

/**
 * Shortcuts for existing users, overlapping the bottom of the hero. A shortcut that exists for
 * both sectors opens a small menu to choose Seagoing or Inland.
 */
export async function QuickAccess({ items }: { items: QuickLink[] }) {
  const t = await getTranslator();
  return (
    <Container className="relative z-10 -mt-14">
      <nav aria-label={t("Quick access")}>
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-lift lg:grid-cols-5">
          {items.map((item, index) => {
            const last = index === items.length - 1;
            const className = cn(
              "flex h-full w-full items-center gap-3 p-4 text-left transition-colors focus-visible:ring-3 focus-visible:ring-ocean/50 focus-visible:outline-none focus-visible:ring-inset md:p-5",
              last ? "bg-navy text-white hover:bg-navy-deep" : "hover:bg-foam data-[state=open]:bg-foam",
            );
            const content = (
              <>
                <IconBadge name={item.icon} tone={last ? "glass" : "sky"} className="size-10 max-sm:hidden" />
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-[14.5px] leading-snug font-semibold wrap-anywhere hyphens-auto", last ? "text-white" : "text-navy")}>{item.label}</span>
                  <span className={cn("block text-[12.5px] leading-snug wrap-anywhere hyphens-auto", last ? "text-sky/80" : "text-muted-foreground")}>{item.description}</span>
                </span>
              </>
            );
            return (
              <li key={item.label} className={cn("border-border", last ? "col-span-2 lg:col-span-1" : "border-r border-b lg:border-b-0")}>
                {item.choices ? (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger className={className}>
                      {content}
                      <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-64 p-1.5">
                      {item.choices.map((choice) => (
                        <DropdownMenuItem key={choice.href} asChild className="cursor-pointer flex-col items-start gap-0 px-3 py-2">
                          <Link href={choice.href}>
                            <span className="font-semibold text-navy">{choice.label}</span>
                            {choice.description && <span className="text-xs text-muted-foreground">{choice.description}</span>}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link href={item.href ?? "/"} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </Container>
  );
}
