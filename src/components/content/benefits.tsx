import { Check } from "lucide-react";

import { BlockHeading } from "@/components/content/blocks";
import { directory } from "@/content/directory";
import { cn } from "@/lib/utils";

/** Green Award's own list of benefits, in English in every language. */
export function BenefitsBlock({ heading, source }: { heading: string; source: "holders" | "providers" }) {
  const { intro, groups } = directory.benefits[source];
  // A single list is introduced by its own sentence; several lists each get a heading in their card.
  const single = groups.length === 1;
  const [first, ...rest] = groups;
  const lead = single ? [...intro, first.heading] : intro;
  return (
    <div>
      <BlockHeading heading={heading} />
      <div lang="en" className="space-y-5">
        <div className="max-w-3xl space-y-3 text-[16px] leading-[1.75] text-foreground/90">
          {lead.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <BenefitCard heading={single ? undefined : first.heading} items={first.items} wide />
        {rest.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {rest.map((group) => (
              <BenefitCard key={group.heading} {...group} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BenefitCard({ heading, items, wide }: { heading?: string; items: string[]; wide?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-6">
      {heading && <h3 className="mb-4 text-[17px] font-bold lowercase first-letter:uppercase">{heading}</h3>}
      <ul className={cn("grid gap-x-8 gap-y-3", wide && "md:grid-cols-2")}>
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
            <Check className="mt-1 size-4 shrink-0 text-ocean" aria-hidden="true" />
            {/* Safe: the import script only lets <strong> through. */}
            <span className="[&_strong]:text-navy" dangerouslySetInnerHTML={{ __html: item }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
