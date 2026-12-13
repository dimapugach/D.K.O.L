import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Quiz } from "@/components/forms/Quiz";

export async function Estimate() {
  const t = await getTranslations("quiz");
  return (
    <section id="estimate" aria-labelledby="estimate-title" className="cv-auto light-section relative overflow-hidden bg-white py-24 text-slate-ink sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 start-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-3xl rtl:translate-x-1/2" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading light id="estimate-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <div className="mt-14">
          <Quiz />
        </div>
      </div>
    </section>
  );
}
