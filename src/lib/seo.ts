import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { hreflang, locales, ogLocale, type Locale } from "@/i18n/routing";
import { pageVersions } from "@/lib/routes";

/** Absolute URL for a locale + path ("" for the home page). */
export function localeUrl(locale: string, path = "") {
  return `${siteConfig.url}/${locale}${path}`;
}

export function alternates(locale: string, path = ""): Metadata["alternates"] {
  const versions = pageVersions(path);
  const langs = locales.filter((l) => versions[l] !== undefined);
  return {
    canonical: localeUrl(locale, path),
    // A page with a single language version gets no hreflang set.
    languages:
      langs.length > 1
        ? {
            ...Object.fromEntries(langs.map((l) => [hreflang[l], localeUrl(l, versions[l])])),
            ...(versions.en !== undefined ? { "x-default": localeUrl("en", versions.en) } : {}),
          }
        : undefined,
  };
}

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  keywords,
  ogAlt,
  noindex = false,
  type = "website",
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string;
  ogAlt: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const versions = pageVersions(path);
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords,
    alternates: alternates(locale, path),
    openGraph: {
      type,
      siteName: siteConfig.name,
      url: localeUrl(locale, path),
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale && versions[l] !== undefined).map((l) => ogLocale[l]),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}
