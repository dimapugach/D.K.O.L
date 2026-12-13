"use client";

import type { ServiceType } from "@/config/pricing";

export const SELECT_SERVICE_EVENT = "dkol:select-service";

/** Preselect a website type in the contact form and scroll to it. */
export function orderService(type: ServiceType) {
  window.dispatchEvent(new CustomEvent<ServiceType>(SELECT_SERVICE_EVENT, { detail: type }));
  const el = document.getElementById("contact");
  if (el) {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    // Move focus for keyboard and screen-reader users once scrolling starts.
    window.setTimeout(() => {
      const first = el.querySelector<HTMLElement>("input[name='name']");
      first?.focus({ preventScroll: true });
    }, 600);
  }
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
