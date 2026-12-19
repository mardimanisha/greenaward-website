import { IconBadge } from "@/components/shared/icon-badge";
import { Container } from "@/components/shared/section";
import { Link } from "@/i18n/link";
import { getTranslator } from "@/i18n/server";
import type { IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { Link as LinkType } from "@/types/content";

/** Shortcuts for existing users (Options 1/2), overlapping the bottom of the hero. */
export async function QuickAccess({ items }: { items: (LinkType & { icon: IconName })[] }) {
  const t = await getTranslator();
  return (
    <Container className="relative z-10 -mt-14">
      <nav aria-label={t("Quick access")}>
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-lift lg:grid-cols-5">
          {items.map((item, index) => {
            const last = index === items.length - 1;
            return (
              <li key={item.label} className={cn("border-border", last ? "col-span-2 lg:col-span-1" : "border-r border-b lg:border-b-0")}>
                <Link
                  href={item.href}
                  className={cn("flex h-full items-center gap-3 p-4 transition-colors md:p-5", last ? "bg-navy text-white hover:bg-navy-deep" : "hover:bg-foam")}
                >
                  <IconBadge name={item.icon} tone={last ? "glass" : "sky"} className="size-10" />
                  <span>
                    <span className={cn("block text-[14.5px] leading-snug font-semibold", last ? "text-white" : "text-navy")}>{item.label}</span>
                    {item.description && <span className={cn("text-[12.5px]", last ? "text-sky/80" : "text-muted-foreground")}>{item.description}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </Container>
  );
}
