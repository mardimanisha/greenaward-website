import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";

import { ActionLink } from "@/components/shared/action-link";
import { IconBadge } from "@/components/shared/icon-badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "@/i18n/link";
import { cn } from "@/lib/utils";
import type { Block, Programme } from "@/types/content";

/**
 * Presentational blocks. Each receives exactly one block's data and renders it.
 * Blocks that need data from elsewhere (documents, news, map) are wired in block-renderer.tsx.
 */

type BlockOf<T extends Block["type"]> = Extract<Block, { type: T }>;

export function BlockHeading({ heading, intro }: { heading?: string; intro?: string }) {
  if (!heading) return null;
  return (
    <div className="mb-6 max-w-2xl">
      <h2 className="text-2xl font-bold md:text-[1.75rem]">{heading}</h2>
      {intro && <p className="mt-2 leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function RichTextBlock({ block }: { block: BlockOf<"rich-text"> }) {
  return (
    <div className="max-w-3xl">
      <BlockHeading heading={block.heading} />
      <div className="space-y-4 text-[16px] leading-[1.75] text-foreground/90">
        {block.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export function HtmlBlock({ block }: { block: BlockOf<"html"> }) {
  return (
    <div lang={block.lang} className="max-w-3xl">
      <BlockHeading heading={block.heading} />
      {/* Safe: the import scripts only let plain text markup through. */}
      <div className="article-text" dangerouslySetInnerHTML={{ __html: block.html }} />
    </div>
  );
}

const columnClass = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" } as const;

export function FeaturesBlock({ block }: { block: BlockOf<"features"> }) {
  return (
    <div>
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ul className={cn("grid gap-4", columnClass[block.columns ?? 3])}>
        {block.items.map((item) => (
          <li
            key={item.title}
            className={cn(
              "rounded-2xl border border-border bg-white p-6",
              item.href && "group relative flex flex-col transition-[border-color,box-shadow] hover:border-ocean hover:shadow-soft has-focus-visible:ring-3 has-focus-visible:ring-ocean/40",
            )}
          >
            <IconBadge name={item.icon} />
            {item.label && <p className="mt-4 text-xs font-bold tracking-[0.1em] text-ocean uppercase">{item.label}</p>}
            <h3 className={cn("text-[17px] font-bold", item.label ? "mt-1.5" : "mt-4")}>
              {item.href ? (
                // The link covers the whole card.
                <Link href={item.href} className="outline-none group-hover:text-ocean after:absolute after:inset-0">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">{item.description}</p>
            {item.href && <ArrowRight className="mt-auto box-content size-5 pt-5 text-ocean transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ListBlock({ block }: { block: BlockOf<"list"> }) {
  return (
    <div className="max-w-3xl">
      <BlockHeading heading={block.heading} />
      <ul className="space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-foreground/90">
            <Check className="mt-1 size-4.5 shrink-0 text-ocean" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ChipsBlock({ block }: { block: BlockOf<"chips"> }) {
  return (
    <div>
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {block.items.map((item) => (
          <li key={item.label} className="flex items-center gap-3 rounded-xl bg-foam px-4 py-3.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-white text-ocean">
              <Check className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold text-navy">{item.label}</span>
              <span className="text-sm text-muted-foreground">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StepsBlock({ block }: { block: BlockOf<"steps"> }) {
  return (
    <div>
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ol className={cn("grid gap-4", block.cycle ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 xl:grid-cols-4")}>
        {block.steps.map((step, index) => (
          <li key={step.title} className={cn("relative rounded-2xl p-6", block.cycle ? "bg-navy text-white" : "border border-border bg-white")}>
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-sm font-bold",
                block.cycle ? "bg-lime text-navy" : "bg-ocean text-white",
              )}
            >
              {block.cycle && index === block.steps.length - 1 ? <Check className="size-4" aria-hidden="true" /> : index + 1}
            </span>
            <h3 className={cn("mt-4 text-[17px] font-bold", block.cycle && "text-white")}>{step.title}</h3>
            <p className={cn("mt-1.5 text-[14.5px] leading-relaxed", block.cycle ? "text-sky/85" : "text-muted-foreground")}>{step.description}</p>
            {step.owner && <p className="mt-3 text-xs font-semibold tracking-wide text-ocean uppercase">{step.owner}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

const levelTone = {
  bronze: "bg-[#9a6a3c]",
  silver: "bg-[#7d8995]",
  gold: "bg-[#b38f22]",
  platinum: "bg-navy",
} as const;

export function LevelsBlock({ block }: { block: BlockOf<"levels"> }) {
  return (
    <div>
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {block.levels.map((level) => (
          <li key={level.name} className="overflow-hidden rounded-2xl border border-border bg-white">
            <div className={cn("px-5 py-4 text-white", levelTone[level.tone])}>
              <p className="text-xs font-semibold tracking-wide uppercase opacity-85">{level.tag}</p>
              <p className="mt-1 text-xl font-bold">{level.name}</p>
            </div>
            <p className="p-5 text-[14.5px] leading-relaxed text-muted-foreground">{level.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StatsBlock({ block }: { block: BlockOf<"stats"> }) {
  return (
    <div>
      <BlockHeading heading={block.heading} />
      <div className="rounded-2xl bg-foam p-6">
        <dl className="grid gap-4 sm:grid-cols-3">
          {block.items.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end rounded-xl bg-white p-5 shadow-soft">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="text-3xl font-bold text-navy">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function TimelineBlock({ block }: { block: BlockOf<"timeline"> }) {
  return (
    <div className="max-w-3xl">
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ol className="border-l-2 border-sky">
        {block.events.map((event) => (
          <li key={event.year} className="relative grid gap-x-6 pb-7 pl-7 last:pb-0 sm:grid-cols-[64px_1fr]">
            <span className="absolute top-1.5 -left-[8px] size-3.5 rounded-full border-[3px] border-white bg-lime" aria-hidden="true" />
            <p className="text-lg leading-snug font-bold text-ocean">{event.year}</p>
            <div>
              <h3 className="text-lg leading-snug font-bold">{event.title}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{event.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FaqBlock({ block }: { block: BlockOf<"faq"> }) {
  return (
    <div className="max-w-3xl">
      <BlockHeading heading={block.heading} />
      <Accordion type="single" collapsible className="rounded-2xl border border-border bg-white px-5">
        {block.items.map((item) => (
          <AccordionItem key={item.question} value={item.question}>
            <AccordionTrigger className="text-base font-semibold text-navy">{item.question}</AccordionTrigger>
            <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export function PeopleBlock({ block }: { block: BlockOf<"people"> }) {
  return (
    <div>
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {block.people.map((person) => (
          <li key={person.name} className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
            {person.photo ? (
              <Image src={person.photo.src} alt="" width={80} height={80} className="size-20 shrink-0 rounded-full object-cover" />
            ) : (
              <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-sky text-xl font-bold text-navy" aria-hidden="true">
                {person.name[0]}
                {person.name.split(" ").at(-1)?.[0]}
              </span>
            )}
            <span>
              <span className="block font-bold text-navy">{person.name}</span>
              <span className="text-sm text-muted-foreground">{person.role}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CtaBlock({ block }: { block: BlockOf<"cta"> }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-navy p-7 text-white md:flex-row md:items-center md:justify-between md:p-9">
      <div>
        <h2 className="text-2xl font-bold text-white">{block.title}</h2>
        <p className="mt-1.5 text-sky/85">{block.description}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {block.actions.map((action, index) => (
          <ActionLink key={action.href} link={action} variant={index === 0 ? "inverse" : "outline-inverse"} />
        ))}
      </div>
    </div>
  );
}

export function ProgrammeCardsBlock({ block, programmes, activeSlug }: { block: BlockOf<"programme-cards">; programmes: Programme[]; activeSlug?: string }) {
  return (
    <div>
      <BlockHeading heading={block.heading} intro={block.intro} />
      <ProgrammeCards programmes={programmes} activeSlug={activeSlug} />
    </div>
  );
}

export function ProgrammeCards({ programmes, activeSlug }: { programmes: Programme[]; activeSlug?: string }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {programmes.map((programme) => {
        const active = programme.slug === activeSlug;
        return (
          <li key={programme.slug}>
            <Link
              href={`/inland/programmes/${programme.slug}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative isolate flex h-64 flex-col justify-end overflow-hidden rounded-2xl p-5 text-white",
                active && "ring-4 ring-lime ring-inset",
              )}
            >
              <Image src={programme.image.src} alt={programme.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#001e3c]/95 to-[#001e3c]/10" aria-hidden="true" />
              <span className="text-xl font-bold">{programme.name}</span>
              <span className="mt-1 line-clamp-2 text-sm text-sky/90">{programme.summary}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
