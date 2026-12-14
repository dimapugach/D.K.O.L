import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
  light = false,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
  light?: boolean;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-start", className)}>
      <p
        className={cn(
          "mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em]",
          light ? "bg-brand-blue/10 text-[#1d4ed8]" : "bg-white/[0.06] text-brand-cyan ring-1 ring-white/10",
        )}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "text-3d text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl",
          light ? "text-slate-ink" : "text-white",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-5 text-pretty text-base leading-relaxed sm:text-lg", light ? "text-slate-soft" : "text-muted")}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
