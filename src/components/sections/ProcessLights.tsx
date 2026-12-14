"use client";

import { useEffect } from "react";

/**
 * Lights the Process step icons one after another, top to bottom, as the
 * reader scrolls. A dot that has lit up stays lit. Earlier dots that were
 * skipped (fast scroll / jump link) catch up in order with a short stagger.
 */
export function ProcessLights() {
  useEffect(() => {
    const dots = Array.from(document.querySelectorAll<HTMLElement>("#process .process-dot"));
    if (!dots.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let lit = -1;

    const lightUpTo = (k: number) => {
      for (let j = lit + 1; j <= k; j++) {
        const dot = dots[j];
        const delay = reduce ? 0 : (j - lit - 1) * 220;
        timers.push(window.setTimeout(() => dot.classList.add("is-on"), delay));
      }
      lit = Math.max(lit, k);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const k = dots.indexOf(e.target as HTMLElement);
          if (k > lit) lightUpTo(k);
        }
        if (lit === dots.length - 1) io.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    dots.forEach((d) => io.observe(d));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
  return null;
}
