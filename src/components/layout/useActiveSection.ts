"use client";

import { useEffect, useState } from "react";

/** Returns the id of the section currently under the upper third of the viewport. */
export function useActiveSection(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    if (!enabled) return;
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -65% 0px", threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, enabled]);

  return active;
}

/** Section closest to the top of the viewport right now (used when switching language). */
export function currentSectionId(): string | null {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
  let current: string | null = null;
  const line = window.innerHeight * 0.35;
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= line) current = s.id;
  }
  return current;
}
