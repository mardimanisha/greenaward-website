"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useI18n } from "@/i18n/client";

/** A pause this long (ms) between wheel events starts a new scroll movement. */
const WHEEL_PAUSE = 250;
/** The wheel moves the next card once the previous one is in place, or after this time (ms) at the latest. */
const STEP_LIMIT = 700;

/**
 * Row of cards that scrolls sideways: by swiping, with the arrows, or with the mouse wheel while the
 * pointer is on the row. At either end the wheel scrolls the page again, and a scroll that
 * started elsewhere on the page simply passes over the row. Cards fade out at the edges (fade-strip).
 */
export function InsightsStrip({ label, children }: { label: string; children: ReactNode }) {
  const { t } = useI18n();
  const list = useRef<HTMLUListElement>(null);
  /** Where the row is sliding to, or null when it stands still. */
  const target = useRef<number | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function step(direction: 1 | -1) {
    const node = list.current;
    const card = node?.firstElementChild;
    if (!node || !card) return;
    const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(node).columnGap);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = node.scrollWidth - node.clientWidth;
    // Counting from the target lets quick clicks on an arrow add up.
    const next = Math.min(max, Math.max(0, (target.current ?? node.scrollLeft) + direction * distance));
    if (!reduced && Math.abs(next - node.scrollLeft) > 1) target.current = next;
    node.scrollTo({ left: next, behavior: reduced ? "instant" : "smooth" });
  }

  useEffect(() => {
    const node = list.current;
    if (!node) return;

    const atStart = () => node.scrollLeft <= 2;
    const atEnd = () => node.scrollLeft >= node.scrollWidth - node.clientWidth - 2;
    const settle = () => {
      target.current = null;
    };
    const update = () => {
      setEdge({ start: atStart(), end: atEnd() });
      if (target.current !== null && Math.abs(node.scrollLeft - target.current) < 1) settle();
    };

    let lastWheel = -Infinity;
    let lastStep = -Infinity;
    let onStrip = false;
    function onWheel(event: WheelEvent) {
      if (event.timeStamp - lastWheel > WHEEL_PAUSE) onStrip = node!.contains(event.target as Node);
      lastWheel = event.timeStamp;
      // Sideways movement (touchpad) already scrolls the row; ctrl + wheel zooms the page.
      if (!onStrip || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (event.deltaY > 0 ? atEnd() : atStart()) return;
      event.preventDefault();
      if (target.current !== null && event.timeStamp - lastStep < STEP_LIMIT) return;
      lastStep = event.timeStamp;
      step(event.deltaY > 0 ? 1 : -1);
    }

    const resize = new ResizeObserver(update);
    resize.observe(node);
    node.addEventListener("scroll", update, { passive: true });
    node.addEventListener("scrollend", settle);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      resize.disconnect();
      node.removeEventListener("scroll", update);
      node.removeEventListener("scrollend", settle);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  const buttonClass =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-ocean text-ocean transition-colors hover:bg-ocean hover:text-white focus-visible:ring-3 focus-visible:ring-ocean/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-35";

  return (
    <>
      <ul
        ref={list}
        aria-label={label}
        data-start={edge.start}
        data-end={edge.end}
        className="fade-strip -mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div className="flex justify-end gap-2">
        <button type="button" className={buttonClass} onClick={() => step(-1)} disabled={edge.start} aria-label={t("Previous insights")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <button type="button" className={buttonClass} onClick={() => step(1)} disabled={edge.end} aria-label={t("More insights")}>
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
