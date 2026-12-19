import { cn } from "@/lib/utils";

export type SectionTone = "white" | "foam" | "navy";

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white text-foreground",
  foam: "bg-foam text-foreground",
  navy: "dark-surface bg-navy text-white",
};

interface SectionProps extends React.ComponentProps<"section"> {
  tone?: SectionTone;
  /** Vertical rhythm; "none" for sections that manage their own spacing */
  spacing?: "default" | "compact" | "none";
}

/** Full-width band with the brand's alternating white / light-blue / navy rhythm. */
export function Section({ tone = "white", spacing = "default", className, children, ...props }: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn(
        "relative",
        toneClasses[tone],
        spacing === "default" && "py-16 md:py-24",
        spacing === "compact" && "py-12 md:py-16",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("container-page", className)} {...props} />;
}
