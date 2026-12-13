import type { MetadataRoute } from "next";
import { legalLastUpdated, legalPages } from "@/config/legal";
import { routing } from "@/i18n/routing";
import { localeUrl } from "@/lib/seo";
import { hreflang } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [{ path: "", priority: 1, freq: "monthly" as const }, ...legalPages.map((p) => ({ path: `/${p}`, priority: 0.3, freq: "yearly" as const }))];
  return paths.flatMap(({ path, priority, freq }) =>
    routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified: path ? new Date(legalLastUpdated) : new Date(),
      changeFrequency: freq,
      priority,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [hreflang[l], localeUrl(l, path)])) },
    })),
  );
}
