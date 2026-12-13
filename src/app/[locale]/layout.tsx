import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Heebo, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isRtl, routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { Analytics } from "@/components/analytics/Analytics";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { consentBootstrapScript } from "@/lib/consent";
import { hasAnyTracking, verification } from "@/config/integrations";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });
const heebo = Heebo({ subsets: ["hebrew", "latin"], variable: "--font-heebo", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#080B14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    ...pageMetadata({ locale, title: t("title"), description: t("description"), keywords: t("keywords"), ogAlt: t("ogAlt") }),
    applicationName: "D.K.O.L",
    formatDetection: { telephone: false, email: false, address: false },
    verification: {
      ...(verification.google ? { google: verification.google } : {}),
      ...(verification.bing ? { other: { "msvalidate.01": verification.bing } } : {}),
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "common" });

  return (
    <html lang={locale} dir={isRtl(locale) ? "rtl" : "ltr"} className={`${manrope.variable} ${heebo.variable}`}>
      <head>
        {hasAnyTracking && <script dangerouslySetInnerHTML={{ __html: consentBootstrapScript }} />}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <NextIntlClientProvider>
          <MotionProvider>
            <a href="#main" className="sr-only z-[100] rounded-full bg-white px-5 py-3 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
              {t("skipToContent")}
            </a>
            <ScrollProgress />
            <Header />
            <main id="main" tabIndex={-1} key={locale} className="outline-none">
              {children}
            </main>
            <Footer />
            <FloatingActions />
            <RevealObserver />
            <Analytics />
            {hasAnyTracking && <ConsentBanner />}
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
