import { legalPages } from "@/config/legal";
import type { Locale } from "@/i18n/routing";

/** Paths (without the locale prefix) of the SEO pages. */
export const routes = {
  canadaEn: "/web-design-canada",
  canadaFr: "/conception-site-web-canada",
  provinceEn: (slug: string) => `/web-design/${slug}`,
  provinceFr: (slug: string) => `/conception-site-web/${slug}`,
  city: (province: string, city: string) => `/web-design/${province}/${city}`,
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  industries: "/industries",
  industry: (slug: string) => `/industries/${slug}`,
  blog: "/blog",
  post: (slug: string) => `/blog/${slug}`,
  audit: "/free-website-audit",
  lp: (slug: string) => `/lp/${slug}`,
} as const;

/** Language pairs for pages that exist in both English and French. */
const enFrPairs: Array<[string, string]> = [
  [routes.canadaEn, routes.canadaFr],
  [routes.provinceEn("quebec"), routes.provinceFr("quebec")],
];

/**
 * Which language versions exist for a path, and at which path.
 * Home and legal pages exist in every locale; the SEO pages are English
 * (plus French for the Canada hub and Quebec); everything else is EN-only.
 */
export function pageVersions(path: string): Partial<Record<Locale, string>> {
  const p = path === "/" ? "" : path.replace(/\/$/, "");
  if (p === "" || legalPages.some((l) => p === `/${l}`)) return { en: p, fr: p, ru: p, he: p };
  for (const [en, fr] of enFrPairs) if (p === en || p === fr) return { en, fr };
  return { en: p };
}

/** Where the language switcher should send a visitor for a given locale. */
export function switchTarget(path: string, target: Locale): string {
  return pageVersions(path)[target] || "/";
}
