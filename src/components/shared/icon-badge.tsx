import { icons, type IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function IconBadge({ name, tone = "sky", className }: { name?: IconName; tone?: "sky" | "lime" | "glass"; className?: string }) {
  if (!name) return null;
  const Icon = icons[name];
  return (
    <span
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
        tone === "sky" && "bg-sky text-navy",
        tone === "lime" && "bg-lime text-navy",
        tone === "glass" && "bg-white/15 text-white",
        className,
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}
