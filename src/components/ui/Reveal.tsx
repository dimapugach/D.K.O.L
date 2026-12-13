import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/**
 * Fades and lifts content into view once. Pure markup (works in server
 * components); a single <RevealObserver/> in the layout toggles visibility.
 * Respects prefers-reduced-motion via CSS.
 */
export function Reveal({ children, delay = 0, className, as = "div", style, ...rest }: Props) {
  const Comp = as;
  return (
    <Comp data-reveal="" className={cn(className)} style={{ ...style, "--reveal-delay": `${delay}s` } as CSSProperties} {...rest}>
      {children}
    </Comp>
  );
}
