import { cn } from "@/lib/cn";

/**
 * Typographic D.K.O.L logo with the brand-coloured dots.
 * Always rendered LTR and isolated so it reads correctly inside RTL text.
 */
export function Logo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const text = size === "lg" ? "text-4xl" : size === "sm" ? "text-lg" : "text-[1.4rem]";
  const dot = size === "lg" ? "h-2.5 w-2.5 mx-1.5" : size === "sm" ? "h-1.5 w-1.5 mx-[3px]" : "h-[7px] w-[7px] mx-1";
  return (
    <span
      dir="ltr"
      translate="no"
      className={cn("inline-flex items-end font-extrabold leading-none tracking-tight [unicode-bidi:isolate]", text, className)}
    >
      <span className="sr-only">D.K.O.L</span>
      <span aria-hidden="true" className="inline-flex items-end">
        D<i className={cn("mb-[0.14em] inline-block rounded-full bg-brand-blue shadow-[0_0_10px_#2563ff]", dot)} />
        K<i className={cn("mb-[0.14em] inline-block rounded-full bg-brand-violet shadow-[0_0_10px_#8b5cf6]", dot)} />
        O<i className={cn("mb-[0.14em] inline-block rounded-full bg-brand-cyan shadow-[0_0_10px_#00d4ff]", dot)} />
        L
      </span>
    </span>
  );
}
