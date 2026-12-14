import { Building2, LayoutGrid, LifeBuoy, PanelsTopLeft, ShoppingBag, WandSparkles, type LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceType } from "@/config/pricing";
import { LearnMoreButton, ServiceDialogHost, type ServiceDetail } from "./ServiceDialogHost";

const services: { key: Exclude<ServiceType, "unsure">; icon: LucideIcon; tint: string }[] = [
  { key: "landing", icon: PanelsTopLeft, tint: "from-[#2563ff] to-[#00d4ff]" },
  { key: "business", icon: Building2, tint: "from-[#5b3df0] to-[#2563ff]" },
  { key: "ecommerce", icon: ShoppingBag, tint: "from-[#8b5cf6] to-[#ec4899]" },
  { key: "catalog", icon: LayoutGrid, tint: "from-[#0ea5e9] to-[#22d3ee]" },
  { key: "redesign", icon: WandSparkles, tint: "from-[#7c3aed] to-[#00d4ff]" },
  { key: "support", icon: LifeBuoy, tint: "from-[#2563ff] to-[#8b5cf6]" },
];

export async function Services() {
  const t = await getTranslations("services");
  const tc = await getTranslations("common");

  const details: ServiceDetail[] = services.map(({ key, tint }) => ({
    key,
    tint,
    title: t(`items.${key}.title`),
    long: t(`items.${key}.long`),
    features: t.raw(`items.${key}.features`) as string[],
    goodFor: t(`items.${key}.goodFor`),
  }));
  const icons = Object.fromEntries(services.map(({ key, icon: Icon }) => [key, <Icon key={key} aria-hidden="true" className="h-6 w-6" />]));

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink-950 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="services-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ key, icon: Icon, tint }, i) => (
            <Reveal as="li" key={key} delay={(i % 3) * 0.08}>
              <article className="card3d group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_30px_60px_-30px_rgba(37,99,255,0.55)] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-24 -top-24 h-56 w-56 rounded-full bg-brand-blue/25 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-start justify-between">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-lg shadow-brand-blue/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span aria-hidden="true" dir="ltr" className="font-mono text-sm font-bold text-white/25">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="relative mt-7 text-xl font-bold text-white sm:text-2xl">{t(`items.${key}.title`)}</h3>
                <p className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{t(`items.${key}.short`)}</p>
                <LearnMoreButton serviceKey={key} label={t("learnMore")} srLabel={t(`items.${key}.title`)} />
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
      <ServiceDialogHost details={details} icons={icons} labels={{ included: t("included"), goodFor: t("goodFor"), order: t("order"), close: tc("close") }} />
    </section>
  );
}
