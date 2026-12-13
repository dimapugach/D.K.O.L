import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/button-styles";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export async function CtaBanner() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="cta-title" className="relative bg-ink-950 px-4 py-20 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] bg-[linear-gradient(120deg,#1d4ed8,#4f2fd8_40%,#7c3aed_70%,#0e7490)] bg-[length:200%_200%] px-6 py-16 text-center shadow-[0_40px_100px_-40px_rgba(91,61,240,0.9)] animate-gradient sm:px-12 sm:py-20">
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
        <div aria-hidden="true" className="absolute -start-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 -end-10 h-72 w-72 rounded-full bg-brand-cyan/30 blur-3xl" />
        <div className="relative">
          <h2 id="cta-title" className="mx-auto max-w-3xl text-balance text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            {t("cta.title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">{t("cta.text")}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#contact" className={buttonClass("light", "lg")}>
              {t("cta.button")}
              <ArrowUpRight aria-hidden="true" className="h-5 w-5 rtl:-scale-x-100" />
            </a>
            <a href={whatsappLink(t("whatsapp.message"))} target="_blank" rel="noopener noreferrer" className={buttonClass("ghost", "lg", "border-white/40 bg-white/10 hover:bg-white/20")}>
              <WhatsAppIcon className="h-5 w-5" />
              {t("cta.whatsapp")}
              <span className="sr-only">({t("common.newTab")})</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
