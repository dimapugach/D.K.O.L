import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "light" | "outline-dark";
type Size = "md" | "lg" | "sm";

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra?: string) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold leading-tight transition-[transform,box-shadow,background-color,color,border-color] duration-200 disabled:pointer-events-none disabled:opacity-60 select-none";
  const sizes: Record<Size, string> = {
    sm: "min-h-10 px-4 py-2 text-sm",
    md: "min-h-12 px-6 py-2.5 text-[0.95rem]",
    lg: "min-h-14 px-7 py-3 text-base",
  };
  const variants: Record<Variant, string> = {
    primary:
      "text-white bg-[linear-gradient(180deg,#4f7dff,#2563ff_38%,#5b3df0_72%,#7c3aed)] [text-shadow:0_1px_1px_rgba(0,0,0,0.35)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-2px_0_rgba(0,0,0,0.25),0_5px_0_#2a1f8f,0_14px_30px_-8px_rgba(91,61,240,0.8)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-2px_0_rgba(0,0,0,0.25),0_7px_0_#2a1f8f,0_20px_40px_-8px_rgba(91,61,240,0.9)] active:translate-y-[4px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.25),0_1px_0_#2a1f8f,0_6px_14px_-6px_rgba(91,61,240,0.7)]",
    ghost:
      "text-white border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_5px_0_rgba(255,255,255,0.07),0_14px_28px_-12px_rgba(0,0,0,0.9)] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08] active:translate-y-[4px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_1px_0_rgba(255,255,255,0.07)] backdrop-blur",
    light: "bg-[linear-gradient(180deg,#ffffff,#e4e7f0)] text-slate-ink shadow-[inset_0_1px_0_#fff,0_5px_0_#a9aec0,0_14px_28px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 active:translate-y-[4px] active:shadow-[inset_0_1px_0_#fff,0_1px_0_#a9aec0]",
    "outline-dark":
      "text-slate-ink border border-slate-ink/15 bg-white hover:border-brand-blue/50 hover:text-brand-blue",
  };
  return cn(base, sizes[size], variants[variant], extra);
}
