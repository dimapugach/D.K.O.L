import { Code2, HeartHandshake, PenTool } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Logo } from "@/components/ui/Logo";

const valueIcons = [PenTool, Code2, HeartHandshake];

export async function About() {
  const t = await getTranslations("about");
  const paragraphs = t.raw("paragraphs") as string[];
  const values = t.raw("values") as { title: string; text: string }[];

  return (
    <section id="about" aria-labelledby="about-title" className="cv-auto relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading align="start" id="about-title" eyebrow={t("eyebrow")} title={t("title")} />
          <Reveal delay={0.1} className="mt-8 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">{paragraphs[0]}</p>
            {paragraphs.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-blue/25 via-brand-violet/20 to-brand-cyan/10 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
            <div aria-hidden="true" className="absolute -end-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -end-4 -top-4 h-32 w-32 rounded-full border border-white/10" />
            <Logo size="lg" className="text-white" />
            <p dir="ltr" className="mt-3 text-sm font-medium tracking-wide text-white/60 [unicode-bidi:isolate]">Web Development &amp; Digital Solutions</p>
            <ul className="mt-10 space-y-4">
              {values.map((v, i) => {
                const Icon = valueIcons[i];
                return (
                  <li key={v.title} className="card3d flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
                    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-violet-deep text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{v.title}</h3>
                      <p className="mt-1 text-sm text-muted">{v.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
