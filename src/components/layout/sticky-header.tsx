"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Sticky menu bar: it stays at the top while the page scrolls, and once the page has
 * moved it gains a shadow and becomes 72px high.
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" />
      <header
        data-scrolled={scrolled}
        className={cn(
          "group/header sticky top-0 z-40 lg:-top-[28px] bg-white shadow-[0_1px_0_var(--color-border)] transition-shadow duration-300",
          scrolled && "shadow-[0_8px_30px_-12px_rgb(0_55_103/0.25)]",
        )}
      >
        {children}
      </header>
    </>
  );
}
