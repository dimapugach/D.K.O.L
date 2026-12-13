"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/events";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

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
    <div className="pointer-events-none fixed bottom-4 end-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:end-6">
      <button
        type="button"
        aria-label={t("common.backToTop")}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        onClick={() => {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
          document.querySelector<HTMLElement>("a[href='#main']")?.focus({ preventScroll: true });
        }}
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink-800/90 text-white shadow-lg backdrop-blur transition-all duration-300 hover:bg-ink-700",
          showTop ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        )}
      >
        <ArrowUp aria-hidden="true" className="h-5 w-5" />
      </button>
      <a
        href={whatsappLink(t("whatsapp.message"))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t("whatsapp.label")} (${t("common.newTab")})`}
        className="pointer-events-auto relative grid h-14 w-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-[0_10px_30px_-6px_rgba(31,168,85,0.7)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
