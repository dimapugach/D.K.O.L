"use client";

import { track } from "@/lib/analytics";

import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { buttonClass } from "@/components/ui/button-styles";
import { orderService } from "@/lib/events";
import type { ServiceType } from "@/config/pricing";

export const OPEN_SERVICE_EVENT = "dkol:open-service";

export type ServiceDetail = {
  key: Exclude<ServiceType, "unsure">;
  title: string;
  long: string;
  features: string[];
  goodFor: string;
  tint: string;
};

/** Single dialog for all service cards; opened via a window event. */
export function ServiceDialogHost({
  details,
  labels,
  icons,
}: {
  details: ServiceDetail[];
  labels: { included: string; goodFor: string; order: string; close: string };
  icons: Record<string, React.ReactNode>;
}) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const current = details.find((d) => d.key === openKey);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      setOpenKey(key);
      track("view_service", { service_type: key, page_type: "home" });
    };
    window.addEventListener(OPEN_SERVICE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SERVICE_EVENT, onOpen);
  }, []);

  return (
    <Dialog open={!!current} onClose={() => setOpenKey(null)} labelledBy="service-dialog-title" closeLabel={labels.close} className="w-[min(100%-1.5rem,46rem)]">
      {current && (
        <div className="p-7 sm:p-10">
          <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${current.tint} text-white`}>{icons[current.key]}</span>
          <h3 id="service-dialog-title" className="mt-6 pe-10 text-2xl font-extrabold sm:text-3xl">
            {current.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{current.long}</p>
          <h4 className="mt-8 text-sm font-bold uppercase tracking-widest text-white/90">{labels.included}</h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {current.features.map((f) => (
              <li key={f} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 text-sm">
                <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-blue/25 text-brand-cyan">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            <strong className="font-semibold text-white">{labels.goodFor}:</strong> {current.goodFor}
          </p>
          <button
            type="button"
            className={buttonClass("primary", "lg", "mt-8 w-full sm:w-auto")}
            onClick={() => {
              const key = current.key;
              setOpenKey(null);
              requestAnimationFrame(() => orderService(key));
            }}
          >
            {labels.order}
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 rtl:-scale-x-100" />
          </button>
        </div>
      )}
    </Dialog>
  );
}

export function LearnMoreButton({ serviceKey, label, srLabel }: { serviceKey: string; label: string; srLabel: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SERVICE_EVENT, { detail: serviceKey }))}
      aria-haspopup="dialog"
      className="relative mt-7 inline-flex w-fit items-center gap-2 rounded-full text-sm font-semibold text-brand-cyan transition-colors after:absolute after:-inset-2 after:content-[''] hover:text-white"
    >
      {label}
      <span className="sr-only">: {srLabel}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </button>
  );
}
