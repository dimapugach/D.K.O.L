"use client";

import { useEffect } from "react";
import { RESTORE_KEY } from "./LanguageSwitcher";

/** After a language switch, jump back to the section the visitor was reading. */
export function RestoreSection() {
  useEffect(() => {
    let id: string | null = null;
    try {
      id = sessionStorage.getItem(RESTORE_KEY);
      sessionStorage.removeItem(RESTORE_KEY);
    } catch {}
    const target = id ? document.getElementById(id) : null;
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        history.replaceState(null, "", `#${id}`);
      });
    }
  }, []);
  return null;
}
