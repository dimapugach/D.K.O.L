"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/events";

const fab =
  "pointer-events-auto grid h-12 w-12 place-items-center rounded-full border-2 border-white/90 text-white shadow-[0_10px_25px_-8px_rgba(0,0,0,0.6)] transition-[transform,opacity] duration-300 hover:scale-105 active:scale-95 focus-visible:outline-offset-4";

export function FloatingActions() {
  const t = useTranslations();
  const locale = useLocale();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToForm = (e: React.MouseEvent) => {
    const form = document.getElementById("contact");
    if (!form) return; // other pages: follow the link to the home page form
    e.preventDefault();
    form.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    document.getElementById("cf-name")?.focus({ preventScroll: true });
  };

  return (
    <div className="pointer-events-none fixed bottom-4 end-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:end-6">
      <a href={`/${locale}#contact`} onClick={goToForm} aria-label={t("common.chat")} title={t("common.chat")} className={cn(fab, "bg-[#e8590c] hover:bg-[#d9480f]")}>
        <MessageCircle aria-hidden="true" className="h-6 w-6" />
      </a>
      <button
        type="button"
        aria-label={t("common.backToTop")}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        onClick={() => {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
          document.querySelector<HTMLElement>("a[href='#main']")?.focus({ preventScroll: true });
        }}
        className={cn(fab, "bg-[#c92a2a] hover:bg-[#b02525]", showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0")}
      >
        <ArrowUp aria-hidden="true" className="h-6 w-6" />
      </button>
    </div>
  );
}
