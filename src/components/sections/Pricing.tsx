import { Check, Sparkles } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { plans } from "@/config/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { PricingButton } from "./PricingButton";

export async function Pricing() {
  const t = await getTranslations("pricing");
  const tc = await getTranslations("common");
  const locale = await getLocale();

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="cv-auto relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute start-1/2 top-24 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-brand-violet/15 blur-[120px] rtl:translate-x-1/2" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="pricing-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <ul className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const features = t.raw(`plans.${plan.id}.features`) as string[];
            const price = plan.price
              ? tc("from", {
                  price: new Intl.NumberFormat(locale, { style: "currency", currency: plan.price.currency, maximumFractionDigits: 0 }).format(plan.price.amount),
                })
              : tc("requestQuote");
            return (
              <Reveal as="li" key={plan.id} delay={i * 0.08} className={cn("relative", plan.featured && "lg:-my-4")}>
                <div
                  className={cn(
                    "card3d relative flex h-full flex-col rounded-[1.75rem] p-px",
                    plan.featured ? "bg-gradient-to-b from-brand-blue via-brand-violet to-brand-cyan/60 shadow-[0_40px_80px_-40px_rgba(91,61,240,0.8)]" : "bg-white/[0.09]",
                  )}
                >
                  <div className={cn("flex h-full flex-col rounded-[calc(1.75rem-1px)] p-8", plan.featured ? "bg-[#0e1326]" : "bg-ink-800/90")}>
                    {plan.featured && (
                      <span className="absolute -top-3.5 start-8 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-violet-deep px-3 py-1 text-xs font-bold text-white shadow-lg">
                        <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                        {t("popular")}
                      </span>
                    )}
                    <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand-cyan">
                      <span dir="ltr">{t(`plans.${plan.id}.name`)}</span>
                    </h3>
                    <p className="mt-2 text-xl font-bold text-white">{t(`plans.${plan.id}.tag`)}</p>
                    <p className="mt-6 text-3xl font-extrabold tracking-tight text-white">{price}</p>
                    <div className="my-7 h-px bg-white/[0.08]" />
                    <ul className="flex-1 space-y-3.5">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-[0.95rem] text-white/85">
                          <span aria-hidden="true" className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", plan.featured ? "bg-brand-blue text-white" : "bg-white/10 text-brand-cyan")}>
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-9">
                      <PricingButton type={plan.serviceType} label={tc("requestQuote")} featured={plan.featured} />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted">
          {t("note")}
        </p>
      </div>
    </section>
  );
}
