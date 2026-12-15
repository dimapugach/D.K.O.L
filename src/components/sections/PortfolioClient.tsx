"use client";

import { track } from "@/lib/analytics";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Info, MapPin, Monitor, Smartphone } from "lucide-react";
import { ProjectSlider } from "./ProjectSlider";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Dialog } from "@/components/ui/Dialog";
import { buttonClass } from "@/components/ui/button-styles";
import { MockFrame } from "@/components/mockups/ConceptSite";
import Image from "next/image";
import { conceptFilter, conceptIds, conceptImages, conceptServiceType, type PortfolioConceptId } from "@/components/mockups/concepts";
import { orderService } from "@/lib/events";
import { cn } from "@/lib/cn";

// Real client projects, shown with the clients' permission.
const clientWork = [
  { id: "mgflooring", images: ["/portfolio/mg-flooring-win-1.webp"] },
  { id: "penguin", images: ["/portfolio/penguin-heating-cooling.webp"] },
  { id: "dsreno", images: ["/portfolio/ds-reno.webp"] },
  { id: "windoor", images: ["/portfolio/windoor.webp"] },
] as const;

const workSlides = clientWork.flatMap((w) => w.images.map((src, i) => ({ id: w.id, src, n: i + 1 })));

const filters = ["all", "food", "realestate", "beauty", "construction", "fashion", "medical"] as const;

export function PortfolioClient({ thumbs }: { thumbs: Record<PortfolioConceptId, ReactNode> }) {
  const t = useTranslations("portfolio");
  const tc = useTranslations("common");
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [openId, setOpenId] = useState<PortfolioConceptId | null>(null);
  const [workIdx, setWorkIdx] = useState(0);
  const work = workSlides[workIdx].id;
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const visible = conceptIds.filter((id) => filter === "all" || conceptFilter[id] === filter);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="cv-auto relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="portfolio-title" eyebrow={t("eyebrow")} title={t("work.title")} subtitle={t("work.subtitle")} />

        <article className="card3d card3d-flat mt-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800/80">
          <ProjectSlider
            slides={workSlides.map((s) => ({ src: s.src, alt: t(`work.items.${s.id}.alt${s.n}`) }))}
            onChange={setWorkIdx}
            labels={{
              region: t("work.title"),
              prev: t("work.prev"),
              next: t("work.next"),
              slide: (n) => t("work.slide", { n, total: workSlides.length }),
            }}
          />
          <div className="border-t border-white/[0.06] bg-ink-800 p-6" aria-live="polite">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-cyan">{t(`work.items.${work}.category`)}</p>
            <h3 className="mt-2 text-xl font-bold text-white">
              <bdi>{t(`work.items.${work}.name`)}</bdi>
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-white/60">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
              {t(`work.items.${work}.location`)}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex rounded-full bg-brand-blue/15 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white/80">
                {t("work.clientProject")}
              </span>
            </div>
          </div>
        </article>

        <div className="mt-24 text-center">
          <h3 className="text-balance text-2xl font-extrabold text-white sm:text-3xl">{t("title")}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted">{t("subtitle")}</p>
        </div>

        <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 rounded-2xl border border-brand-cyan/20 bg-brand-cyan/[0.06] px-4 py-3 text-center text-sm text-white/80">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
          {t("notice")}
        </p>

        <div role="group" aria-label={t("filterLabel")} className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors",
                filter === f ? "bg-white text-ink-950" : "border border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/[0.08] hover:text-white",
              )}
            >
              {t(`filters.${f}`)}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((id) => (
              <motion.li
                key={id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="card3d group relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800/80 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_30px_60px_-30px_rgba(139,92,246,0.55)]">
                  {thumbs[id]}
                  <div className="relative border-t border-white/[0.06] bg-ink-800 p-6">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-cyan">
                      {t(`items.${id}.category`)}
                    </p>
                    <h3 className={id === "cafe" || id === "residences" || id === "beauty" || id === "construction" || id === "fashion" || id === "medical" ? "sr-only" : "mt-2 text-xl font-bold text-white"}>
                      <bdi>{t(`items.${id}.name`)}</bdi>
                    </h3>
                    <span className="mt-3 inline-flex rounded-full border border-white/10 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white/60">
                      {t("badge")}
                    </span>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => {
                        setDevice("desktop");
                        setOpenId(id);
                        track("view_portfolio", { service_type: id, page_type: "home" });
                      }}
                      className="mt-5 flex w-full items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-white/[0.1]"
                    >
                      {t("view")}
                      <span className="sr-only">: {t(`items.${id}.name`)}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
                    </button>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <Dialog open={!!openId} onClose={() => setOpenId(null)} labelledBy="concept-dialog-title" closeLabel={tc("close")} className="w-[min(100%-1rem,72rem)]">
        {openId && (
          <div className="grid gap-0 lg:grid-cols-[1fr_20rem]">
            <div className="order-2 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,255,0.18),transparent_60%)] p-4 sm:p-8 lg:order-1">
              {conceptImages[openId]?.mobile && device === "mobile" ? (
                <div className="mx-auto w-[min(100%,300px)] rounded-[2.4rem] border border-white/15 bg-[#0b0e17] p-2.5 shadow-2xl">
                  <div className="relative aspect-[460/996] overflow-hidden rounded-[1.9rem]">
                    <Image src={conceptImages[openId]!.mobile!} alt={t(`items.${openId}.alt`)} fill sizes="300px" className="object-cover object-top" />
                  </div>
                </div>
              ) : conceptImages[openId] ? (
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl" style={{ aspectRatio: `${conceptImages[openId]!.w} / ${conceptImages[openId]!.h}`, background: conceptImages[openId]!.bg }}>
                  <Image src={conceptImages[openId]!.src} alt={t(`items.${openId}.alt`)} fill sizes="(min-width: 1024px) 50rem, 95vw" className="object-contain" />
                </div>
              ) : device === "desktop" ? (
                <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                  <div className="flex items-center gap-1.5 bg-[#151b2b] px-3 py-2.5" aria-hidden="true">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <span className="ms-3 h-4 flex-1 rounded-full bg-white/[0.06]" />
                  </div>
                  <div role="img" aria-label={t(`items.${openId}.alt`)}>
                    <MockFrame id={openId} uid={`dlg-${openId}`} scroll aspect="16 / 10" />
                  </div>
                </div>
              ) : (
                <div className="mx-auto w-[min(100%,300px)] rounded-[2.4rem] border border-white/15 bg-[#0b0e17] p-2.5 shadow-2xl">
                  <div role="img" aria-label={t(`items.${openId}.alt`)} className="overflow-hidden rounded-[1.9rem]">
                    <MockFrame id={openId} device="mobile" uid={`dlg-m-${openId}`} scroll />
                  </div>
                </div>
              )}
            </div>
            <div className="order-1 border-b border-white/[0.06] p-6 pe-16 sm:p-8 lg:order-2 lg:border-b-0 lg:border-s lg:pe-8 lg:pt-16">
              <span className="inline-flex rounded-full bg-brand-cyan/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-cyan">
                {t("badge")}
              </span>
              <p className="mt-4 text-sm text-muted">{t(`items.${openId}.category`)}</p>
              <h3 id="concept-dialog-title" className={openId === "cafe" || openId === "residences" || openId === "beauty" || openId === "construction" || openId === "fashion" || openId === "medical" ? "sr-only" : "mt-1 text-2xl font-extrabold"}>
                <bdi>{t(`items.${openId}.name`)}</bdi>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(`items.${openId}.description`)}</p>

              <div role="group" aria-label={t("deviceToggle")} hidden={!!conceptImages[openId] && !conceptImages[openId]?.mobile} className="mt-6 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                {(["desktop", "mobile"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={device === d}
                    onClick={() => setDevice(d)}
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
                      device === d ? "bg-white text-ink-950" : "text-white/70 hover:text-white",
                    )}
                  >
                    {d === "desktop" ? <Monitor aria-hidden="true" className="h-4 w-4" /> : <Smartphone aria-hidden="true" className="h-4 w-4" />}
                    {t(d)}
                  </button>
                ))}
              </div>

              <h4 className="mt-7 text-xs font-bold uppercase tracking-widest text-white/80">{t("pagesTitle")}</h4>
              <ul className="mt-3 space-y-2.5">
                {(t.raw(`items.${openId}.features`) as string[]).map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={buttonClass("primary", "md", "mt-8 w-full")}
                onClick={() => {
                  const type = conceptServiceType[openId];
                  setOpenId(null);
                  requestAnimationFrame(() => orderService(type));
                }}
              >
                {t("orderSimilar")}
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
