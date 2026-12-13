import { BadgeCheck, Fingerprint, Gauge, Headset, Languages, ListChecks, MonitorSmartphone, Palette, Rocket, SearchCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Fingerprint, Palette, MonitorSmartphone, Gauge, SearchCheck, Languages, ListChecks, Rocket, Headset, BadgeCheck];

export async function WhyUs() {
  const t = await getTranslations("why");
  const items = t.raw("items") as { title: string; text: string }[];

  return (
    <section id="why" aria-labelledby="why-title" className="cv-auto light-section relative overflow-hidden bg-paper py-24 text-slate-ink sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 end-[-10%] h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-8rem] start-[-8%] h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading light id="why-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={item.title} delay={(i % 5) * 0.06}>
                <div className="group flex h-full gap-4 rounded-3xl border border-slate-ink/[0.07] bg-white p-5 shadow-[0_1px_2px_rgba(11,16,32,0.04),0_12px_32px_-18px_rgba(11,16,32,0.18)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-22px_rgba(37,99,255,0.35)] sm:block sm:p-6">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue/12 to-brand-violet/12 text-[#1d4ed8] ring-1 ring-brand-blue/15 transition-colors duration-300 group-hover:from-brand-blue group-hover:to-brand-violet-deep group-hover:text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-snug sm:mt-5">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-soft sm:mt-2">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
