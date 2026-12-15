"use client";

import { useEffect } from "react";
import { RESTORE_KEY } from "./LanguageSwitcher";

/** Drops "#section" from the address bar so a copied link is always the clean page URL. */
function clearHash() {
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
}

/**
 * After a language switch, jump back to the section the visitor was reading.
 * Section links (#estimate, #portfolio…) still scroll as usual, but the hash is
 * removed from the address bar afterwards.
 */
export function RestoreSection() {
  useEffect(() => {
    let id: string | null = null;
    try {
      id = sessionStorage.getItem(RESTORE_KEY);
      sessionStorage.removeItem(RESTORE_KEY);
    } catch {}
    const target = id ? document.getElementById(id) : null;
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" }));
    }

    // Arrived with a hash (e.g. /en#estimate from another page): let the browser scroll first.
    const initial = window.setTimeout(clearHash, 800);
    window.addEventListener("hashchange", clearHash);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("hashchange", clearHash);
    };
  }, []);
  return null;
}
