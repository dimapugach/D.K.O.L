import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { hreflang, locales, ogLocale, type Locale } from "@/i18n/routing";

/** Absolute URL for a locale + path ("" for the home page). */
export function localeUrl(locale: string, path = "") {
  return `${siteConfig.url}/${locale}${path}`;
}

export function alternates(locale: string, path = ""): Metadata["alternates"] {
  return {
    canonical: localeUrl(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [hreflang[l], localeUrl(l, path)])),
      "x-default": localeUrl("en", path),
    },
  };
}

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  keywords,
  ogAlt,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string;
  ogAlt: string;
}): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url: localeUrl(locale, path),
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
    robots: { index: true, follow: true },
  };
}
