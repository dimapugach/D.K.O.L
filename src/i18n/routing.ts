import { defineRouting } from "next-intl/routing";

export const locales = ["en", "ru", "he"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
  // English is the default; a visitor's explicit choice is remembered in
  // the NEXT_LOCALE cookie (handled in src/proxy.ts).
  localeDetection: false,
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});

export const rtlLocales: Locale[] = ["he"];
export const isRtl = (l: string) => rtlLocales.includes(l as Locale);

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
  he: "he_IL",
};
