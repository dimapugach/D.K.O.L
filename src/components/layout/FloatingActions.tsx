"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/events";
import { ChatWidget } from "./ChatWidget";

const fab =
  "pointer-events-auto grid h-12 w-12 place-items-center rounded-full border-2 border-white/90 text-white shadow-[0_10px_25px_-8px_rgba(0,0,0,0.6)] transition-[transform,opacity] duration-300 hover:scale-105 active:scale-95 focus-visible:outline-offset-4";

export function FloatingActions() {
  const t = useTranslations();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 end-4 z-[55] flex flex-col items-center gap-3 sm:bottom-6 sm:end-6">
      <ChatWidget fabClass={fab} />
      <button
        type="button"
        aria-label={t("common.backToTop")}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        onClick={() => {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
          document.querySelector<HTMLElement>("a[href='#main']")?.focus({ preventScroll: true });
        }}
        className={cn(fab, "bg-gradient-to-br from-brand-blue via-brand-violet-deep to-brand-violet hover:brightness-110 [html[data-kb-open]_&]:invisible", showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0")}
      >
        <ArrowUp aria-hidden="true" className="h-6 w-6" />
      </button>
    </div>
  );
}
