import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Field({
  id,
  label,
  error,
  required,
  requiredLabel,
  optionalLabel,
  light,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
  light?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("mb-2 flex items-baseline gap-1.5 text-sm font-semibold", light ? "text-slate-ink" : "text-white/90")}>
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-brand-cyan">*</span>
            {requiredLabel && <span className="sr-only">({requiredLabel})</span>}
          </>
        )}
        {!required && optionalLabel && <span className={cn("text-xs font-normal", light ? "text-slate-soft" : "text-white/55")}>({optionalLabel})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={cn("mt-1.5 text-sm font-medium", light ? "text-[#b91c1c]" : "text-[#fca5a5]")}>
          {error}
        </p>
      )}
    </div>
  );
}

export function inputClass(light: boolean, invalid: boolean) {
  return cn(
    "block w-full rounded-xl border px-4 py-3 text-base outline-none transition-[border-color,box-shadow,background-color] placeholder:opacity-100 focus-visible:outline-none",
    light
      ? "border-slate-ink/15 bg-white text-slate-ink placeholder:text-slate-soft/70 focus:border-brand-blue focus:shadow-[0_0_0_4px_rgba(37,99,255,0.15)]"
      : "border-white/12 bg-white/[0.04] text-white placeholder:text-white/40 focus:border-brand-cyan focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(0,212,255,0.15)]",
    invalid && (light ? "border-[#dc2626]" : "border-[#f87171]"),
  );
}
