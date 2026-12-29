"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

interface PageTocProps {
  label: string;
  items: { id: string; label: string }[];
}

/** "On this page" side navigation. The topic being read is highlighted while the page scrolls. */
export function PageToc({ label, items }: PageTocProps) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const sections = items.flatMap((item) => document.getElementById(item.id) ?? []);
      if (!sections.length) return;
      // The last topic whose top has passed the upper third of the window; at the end of the page, the last one.
      const line = window.innerHeight / 3;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
      const last = sections[sections.length - 1];
      const atEnd = window.scrollY > 0 && last.getBoundingClientRect().bottom <= window.innerHeight && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive((atEnd ? last : (passed.at(-1) ?? sections[0])).id);
    }
    function schedule() {
      frame ||= requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav aria-label={label} className="hidden lg:block">
      <div className="sticky top-24 border-l-2 border-border">
        <p className="px-4 pb-2 text-xs font-bold tracking-[0.12em] text-ocean uppercase">{label}</p>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === active ? "location" : undefined}
                className={cn(
                  "-ml-0.5 block border-l-2 px-4 py-2 text-[14.5px] transition-colors hover:border-lime hover:text-navy",
                  item.id === active ? "border-lime bg-lime-soft/60 font-semibold text-navy" : "border-transparent text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
