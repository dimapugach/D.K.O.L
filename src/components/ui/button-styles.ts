import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "light" | "outline-dark";
type Size = "md" | "lg" | "sm";

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra?: string) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold leading-tight transition-[transform,box-shadow,background-color,color,border-color] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 select-none";
  const sizes: Record<Size, string> = {
    sm: "min-h-10 px-4 py-2 text-sm",
    md: "min-h-12 px-6 py-2.5 text-[0.95rem]",
    lg: "min-h-14 px-7 py-3 text-base",
  };
  const variants: Record<Variant, string> = {
    primary:
      "text-white bg-[linear-gradient(110deg,#2563ff,#5b3df0_55%,#7c3aed)] shadow-[0_10px_30px_-10px_rgba(37,99,255,0.8)] hover:shadow-[0_14px_40px_-8px_rgba(91,61,240,0.85)] hover:-translate-y-0.5",
    ghost:
      "text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/30 backdrop-blur",
    light: "bg-white text-slate-ink hover:bg-white/90 hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]",
    "outline-dark":
      "text-slate-ink border border-slate-ink/15 bg-white hover:border-brand-blue/50 hover:text-brand-blue",
  };
  return cn(base, sizes[size], variants[variant], extra);
}
