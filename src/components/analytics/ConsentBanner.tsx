"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent } from "@/lib/consent";
import { buttonClass } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";

/** Rendered only when at least one tracking integration is configured. */
export function ConsentBanner() {
  const t = useTranslations("consent");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Deferred so the first paint is never blocked by the banner.
    const first = requestAnimationFrame(() => {
      if (!readConsent()) setOpen(true);
    });
    const reopen = () => {
      const cur = readConsent();
      setAnalytics(!!cur?.analytics);
      setMarketing(!!cur?.marketing);
      setCustom(true);
      setOpen(true);
      requestAnimationFrame(() => ref.current?.focus());
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const done = (a: boolean, m: boolean) => {
    saveConsent(a, m);
    setOpen(false);
  };

  const toggle = (id: string, label: string, desc: string, checked: boolean, onChange?: (v: boolean) => void) => (
    <label htmlFor={id} className="flex items-start gap-3 rounded-2xl border border-white/10 p-3.5">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={!onChange}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-brand-blue"
      />
      <span>
        <span className="block text-sm font-semibold text-white">{label}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-white/70">{desc}</span>
      </span>
    </label>
  );

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-3xl border border-white/10 bg-ink-900/95 p-5 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] outline-none backdrop-blur-xl sm:bottom-5 sm:p-6"
    >
      <h2 id={titleId} className="text-base font-bold">{t("title")}</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/75">
        {t("text")}{" "}
        <a href={`/${locale}/cookies`} className="font-semibold text-white underline underline-offset-4">{t("policy")}</a>
      </p>
      {custom && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {toggle("cc-necessary", t("necessary"), t("necessaryDesc"), true)}
          {toggle("cc-analytics", t("analytics"), t("analyticsDesc"), analytics, setAnalytics)}
          {toggle("cc-marketing", t("marketing"), t("marketingDesc"), marketing, setMarketing)}
        </div>
      )}
      <div className={cn("mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap", custom ? "sm:justify-end" : "sm:justify-end")}>
        {custom ? (
          <button type="button" onClick={() => done(analytics, marketing)} className={buttonClass("ghost", "sm")}>
            {t("save")}
          </button>
        ) : (
          <button type="button" onClick={() => setCustom(true)} className={buttonClass("ghost", "sm")}>
            {t("customize")}
          </button>
        )}
        <button type="button" onClick={() => done(false, false)} className={buttonClass("ghost", "sm")}>
          {t("rejectAll")}
        </button>
        <button type="button" onClick={() => done(true, true)} className={buttonClass("primary", "sm")}>
          {t("acceptAll")}
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className="text-start text-muted hover:text-white">
      {label}
    </button>
  );
}
