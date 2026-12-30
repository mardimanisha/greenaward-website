"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

/** Round arrow at the bottom right. It appears once the page has been scrolled and leads back to the top. */
export function BackToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 200);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
      aria-label={t("Back to top")}
      title={t("Back to top")}
      className={cn(
        "fixed right-5 bottom-5 z-30 grid size-12 cursor-pointer place-items-center rounded-full bg-ocean text-white shadow-lift ring-2 ring-white transition-[opacity,translate,background-color,visibility] duration-300 hover:bg-navy focus-visible:ring-4 focus-visible:ring-ocean/40 focus-visible:outline-none md:right-8 md:bottom-8 motion-reduce:transition-none",
        !visible && "invisible translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
