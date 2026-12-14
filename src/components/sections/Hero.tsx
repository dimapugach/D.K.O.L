import { ArrowDown, ArrowUpRight, Check, Globe } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonClass } from "@/components/ui/button-styles";
import Image from "next/image";
import { HeroVisual } from "./HeroVisual";

export async function Hero() {
  const t = await getTranslations("hero");
  const tc = await getTranslations("contact");
  const chips = t.raw("chips") as string[];

  return (
    <section id="home" aria-labelledby="hero-title" className="noise relative isolate overflow-hidden pt-[calc(var(--header-h)+2.5rem)] sm:pt-[calc(var(--header-h)+4rem)]">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="blob absolute -top-32 start-[-10%] h-[34rem] w-[34rem] rounded-full bg-brand-blue/30 blur-[120px]" />
        <div className="blob absolute top-20 end-[-12%] h-[30rem] w-[30rem] rounded-full bg-brand-violet/25 blur-[120px] [animation-delay:-6s]" />
        <div className="blob absolute bottom-[-10rem] start-1/3 h-[24rem] w-[24rem] rounded-full bg-brand-cyan/15 blur-[110px] [animation-delay:-12s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-28">
        <div className="text-start">
          <p className="rise rise-1 glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white/85 sm:text-sm">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
            </span>
            {t("eyebrow")}
          </p>
          <h1 id="hero-title" className="rise-move text-3d text-balance text-[2.35rem] font-extrabold leading-[1.04] tracking-tight text-white min-[380px]:text-[2.6rem] sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]">
            {t("titleStart")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h1>
          <p className="rise-move mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{t("description")}</p>
          <div className="rise rise-4 mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <a href="#estimate" data-track="click_get_quote" data-track-location="hero" className={buttonClass("primary", "lg")}>
              {t("ctaPrimary")}
              <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </a>
            <a href="#portfolio" className={buttonClass("ghost", "lg")}>
              {t("ctaSecondary")}
            </a>
          </div>
          <ul className="rise rise-5 mt-9 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-white/75">
            {chips.map((c) => (
              <li key={c} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full bg-brand-blue/20 text-brand-cyan">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span dir="auto">{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise rise-3 relative px-2 pb-6 sm:px-6 lg:flex lg:flex-col lg:self-stretch lg:px-0 lg:pb-0">
          <div className="lg:flex lg:flex-1 lg:flex-col lg:justify-center relative">
            <div aria-hidden="true" className="ring-glow pointer-events-none absolute start-1/2 top-1/2 -z-10 aspect-square w-[92%] -translate-x-1/2 -translate-y-[56%] rtl:translate-x-1/2" />
            <HeroVisual
              alt={t("visualAlt")}
              laptop={
                <div className="relative aspect-[1037/601] bg-[#2a6ea8]">
                  <Image src="/hero/hero-laptop.webp" alt="" fill priority sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
                </div>
              }
              phone={
                <div className="relative aspect-[430/984] bg-[#2a8ad0]">
                  <Image src="/hero/hero-phone.webp" alt="" fill priority sizes="(min-width: 1024px) 180px, 30vw" className="object-cover object-top" />
                </div>
              }
            />
          </div>
          <div className="glass mx-auto mt-8 flex w-fit lg:-mb-6 lg:-translate-y-[4.5rem] max-w-full items-center gap-3 rounded-2xl px-4 py-3 text-start sm:mt-10 sm:px-5">
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-blue/20 text-brand-cyan">
              <Globe className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-white sm:text-base">{tc("provincesTitle")}</span>
              <span className="mt-0.5 block text-xs tracking-wide text-white/65 sm:text-sm" dir="ltr">{tc("provinces")}</span>
            </span>
          </div>
        </div>
      </div>

      <a href="#services" className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-white/55 transition-colors hover:text-white lg:flex rtl:translate-x-1/2">
        {t("scroll")}
        <ArrowDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
