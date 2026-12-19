import { cn } from "@/lib/utils";

export function Eyebrow({ className, tone = "default", ...props }: React.ComponentProps<"p"> & { tone?: "default" | "inverse" | "lime" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase",
        "before:h-0.5 before:w-6 before:bg-lime before:content-['']",
        tone === "default" && "text-ocean",
        tone === "inverse" && "text-sky",
        tone === "lime" && "text-lime-bright",
        className,
      )}
      {...props}
    />
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "default", as: Heading = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow tone={tone === "inverse" ? "inverse" : "default"}>{eyebrow}</Eyebrow>}
      <Heading className={cn("mt-3 text-3xl leading-tight font-bold md:text-[2.4rem]", tone === "inverse" && "text-white")}>{title}</Heading>
      {description && <p className={cn("mt-4 text-lg leading-relaxed", tone === "inverse" ? "text-sky/90" : "text-muted-foreground")}>{description}</p>}
    </div>
  );
}
