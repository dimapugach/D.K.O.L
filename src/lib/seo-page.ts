import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import type { SeoLocale } from "@/content/ui";

const ogAlt = { en: "D.K.O.L — Web Development & Digital Solutions", fr: "D.K.O.L — Développement Web et solutions numériques" };

/** Guards a page that exists only in the given locale(s). Returns the narrowed locale. */
export function requireLocale<L extends SeoLocale>(locale: string, allowed: readonly L[]): L {
  if (!(allowed as readonly string[]).includes(locale)) notFound();
  setRequestLocale(locale);
  return locale as L;
}

export function seoMeta(opts: { locale: SeoLocale; path: string; title: string; description: string; noindex?: boolean; type?: "website" | "article" }): Metadata {
  return pageMetadata({ ...opts, ogAlt: ogAlt[opts.locale] });
}
