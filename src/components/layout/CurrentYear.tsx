"use client";

/** Renders the visitor's current year (not the build year). */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
