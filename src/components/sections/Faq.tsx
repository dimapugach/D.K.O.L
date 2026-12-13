"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

export function Faq() {
  const t = useTranslations("faq");
  const tAll = useTranslations();
  const items = t.raw("items") as { q: string; a: string }[];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="cv-auto light-section relative bg-paper py-24 text-slate-ink sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading light align="start" id="faq-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
          <div className="mt-10 hidden rounded-3xl bg-ink-950 p-7 text-white shadow-[0_30px_60px_-30px_rgba(11,16,32,0.6)] lg:block">
            <p className="text-xl font-bold">{t("helpTitle")}</p>
            <a
              href={whatsappLink(tAll("whatsapp.message"))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#107c41] px-6 font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t("helpButton")}
              <span className="sr-only">({tAll("common.newTab")})</span>
            </a>
          </div>
        </div>
        <ul className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className={cn("rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300", isOpen ? "border-brand-blue/30 shadow-[0_18px_40px_-24px_rgba(37,99,255,0.45)]" : "border-slate-ink/[0.08]")}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-start text-base font-bold sm:px-6 sm:text-lg"
                  >
                    {item.q}
                    <span aria-hidden="true" className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300", isOpen ? "rotate-45 bg-brand-blue text-white" : "bg-paper-2 text-slate-ink")}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="collapse-grid" data-open={isOpen} inert={!isOpen}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 leading-relaxed text-slate-soft sm:px-6">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
