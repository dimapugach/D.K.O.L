import { Code2, FlaskConical, LifeBuoy, MessagesSquare, PenTool, Rocket, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { ProcessLights } from "./ProcessLights";

const icons = [MessagesSquare, Workflow, PenTool, Code2, FlaskConical, Rocket, LifeBuoy];

export async function Process() {
  const t = await getTranslations("process");
  const steps = t.raw("steps") as { title: string; text: string }[];

  return (
    <section id="process" aria-labelledby="process-title" className="cv-auto relative overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="process-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ol className="process-list relative mt-16 space-y-6 lg:space-y-0">
          {/* track + scroll-driven fill (CSS animation-timeline; static fill where unsupported) */}
          <span aria-hidden="true" className="absolute bottom-4 start-[1.25rem] top-4 w-0.5 rounded-full bg-white/[0.08] sm:start-[1.6rem] lg:start-1/2 lg:-translate-x-1/2 rtl:lg:translate-x-1/2" />
          <span aria-hidden="true" className="process-fill absolute bottom-4 start-[1.25rem] top-4 w-0.5 origin-top rounded-full bg-gradient-to-b from-brand-blue via-brand-violet to-brand-cyan sm:start-[1.6rem] lg:start-1/2 lg:-translate-x-1/2 rtl:lg:translate-x-1/2" />
          {steps.map((s, i) => {
            const Icon = icons[i];
            const even = i % 2 === 0;
            return (
              <li key={s.title} className="relative lg:grid lg:min-h-[9rem] lg:grid-cols-2 lg:gap-20">
                <Reveal className={cn("ps-14 sm:ps-[4.5rem] lg:ps-0", even ? "lg:col-start-1 lg:text-end rtl:lg:text-start" : "lg:col-start-2")}>
                  <div className="card3d rounded-3xl border border-white/[0.09] bg-ink-800 p-5 hover:shadow-[0_24px_48px_-24px_rgba(37,99,255,0.35)] sm:p-6">
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-cyan">
                      <span dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                    </p>
                    <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
                <span
                  aria-hidden="true"
                  className="process-dot absolute start-0 top-4 grid h-10 w-10 place-items-center overflow-hidden rounded-xl ring-4 ring-white sm:h-[3.25rem] sm:w-[3.25rem] sm:rounded-2xl sm:ring-8 lg:start-1/2 lg:top-6 lg:-ms-[1.625rem]"
                >
                  <Icon className="relative z-10 h-5 w-5" />
                </span>
              </li>
            );
          })}
        </ol>
        <ProcessLights />
      </div>
    </section>
  );
}
