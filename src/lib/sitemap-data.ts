import { legalLastUpdated, legalPages } from "@/config/legal";
import { siteConfig } from "@/config/site";
import { hreflang, locales } from "@/i18n/routing";
import { posts } from "@/content/blog";
import { industries } from "@/content/industries";
import { provinceContent } from "@/content/locations";
import { services } from "@/content/services";
import { provinces, publishedCities } from "@/data/canada-locations";
import { pageVersions, routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";

/** Date the SEO content was last edited. Update it when content changes. */
export const contentUpdated = "2026-12-13";

type Entry = { locale: string; path: string; lastmod: string };

export const sitemapSections = ["pages", "locations", "services", "industries", "blog"] as const;
export type SitemapSection = (typeof sitemapSections)[number];

/** Only indexable pages. Ad landing pages (/lp) are noindex and never listed. */
export function sitemapEntries(section: SitemapSection): Entry[] {
  const en = (path: string, lastmod = contentUpdated): Entry => ({ locale: "en", path, lastmod });
  switch (section) {
    case "pages":
      return [
        ...locales.map((locale) => ({ locale, path: "", lastmod: contentUpdated })),
        ...legalPages.flatMap((l) => locales.map((locale) => ({ locale, path: `/${l}`, lastmod: legalLastUpdated }))),
        en(routes.audit),
      ];
    case "locations":
      return [
        en(routes.canadaEn),
        { locale: "fr", path: routes.canadaFr, lastmod: contentUpdated },
        ...provinces.filter((p) => p.publicationStatus === "published" && provinceContent[p.slug]).map((p) => en(routes.provinceEn(p.slug))),
        ...provinces.filter((p) => p.languages.includes("fr")).map((p) => ({ locale: "fr", path: routes.provinceFr(p.slugFr), lastmod: contentUpdated })),
        ...publishedCities().filter((c) => c.city.slug === "winnipeg").map((c) => en(routes.city(c.province.slug, c.city.slug))),
      ];
    case "services":
      return [en(routes.services), ...services.map((s) => en(routes.service(s.slug)))];
    case "industries":
      return [en(routes.industries), ...industries.map((i) => en(routes.industry(i.slug)))];
    case "blog":
      return [en(routes.blog), ...posts.map((p) => en(routes.post(p.slug), p.updated ?? p.published))];
  }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function sectionXml(section: SitemapSection): string {
  const urls = sitemapEntries(section).map(({ locale, path, lastmod }) => {
    const v = pageVersions(path);
    const langs = locales.filter((l) => v[l] !== undefined);
    const alt =
      langs.length > 1
        ? [
            ...langs.map((l) => `<xhtml:link rel="alternate" hreflang="${hreflang[l]}" href="${esc(localeUrl(l, v[l]))}"/>`),
            v.en !== undefined ? `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(localeUrl("en", v.en))}"/>` : "",
          ].join("")
        : "";
    return `<url><loc>${esc(localeUrl(locale, path))}</loc><lastmod>${lastmod}</lastmod>${alt}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

export function indexXml(): string {
  const items = sitemapSections.map((s) => {
    const lastmod = sitemapEntries(s).reduce((a, e) => (e.lastmod > a ? e.lastmod : a), "");
    return `<sitemap><loc>${siteConfig.url}/sitemaps/${s}.xml</loc><lastmod>${lastmod}</lastmod></sitemap>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`;
}

export const xmlHeaders = { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" };
