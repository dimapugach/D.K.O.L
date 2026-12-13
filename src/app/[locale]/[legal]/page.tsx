import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { legalLastUpdated, legalPages, type LegalPage } from "@/config/legal";
import { routing } from "@/i18n/routing";
import { localeUrl, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LdJson } from "@/components/seo/LdJson";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => legalPages.map((legal) => ({ locale, legal })));
}

type Props = { params: Promise<{ locale: string; legal: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, legal } = await params;
  if (!hasLocale(routing.locales, locale) || !legalPages.includes(legal as LegalPage)) return {};
  const t = await getTranslations({ locale, namespace: "legal" });
  const tm = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: `/${legal}`,
    title: `${t(`${legal as LegalPage}.title`)} — D.K.O.L`,
    description: t(`${legal as LegalPage}.description`),
    ogAlt: tm("ogAlt"),
  });
}

export default async function LegalDocument({ params }: Props) {
  const { locale, legal } = await params;
  if (!legalPages.includes(legal as LegalPage)) notFound();
  setRequestLocale(locale);
  const doc = legal as LegalPage;
  const t = await getTranslations("legal");
  const sections = t.raw(`${doc}.sections`) as { h: string; p: string }[];
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(legalLastUpdated));

  return (
    <article className="relative overflow-hidden pb-24 pt-[calc(var(--header-h)+4rem)]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 start-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-blue/15 blur-[120px] rtl:translate-x-1/2" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <a href={`/${locale}`} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white">
          <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
          {t("backHome")}
        </a>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{t(`${doc}.title`)}</h1>
        <p className="mt-3 text-sm text-muted">
          {t("updated")}: <time dateTime={legalLastUpdated}>{date}</time>
        </p>
        <p role="note" className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300/30 bg-amber-300/[0.07] p-4 text-sm text-amber-100">
          <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          {t("draft")}
        </p>
        <div className="mt-10 space-y-9">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-bold text-white">{s.h}</h2>
              <p className="mt-3 leading-relaxed text-white/75">{s.p}</p>
            </section>
          ))}
        </div>
      </div>
      <LdJson
        data={{
          "@type": "WebPage",
          name: t(`${doc}.title`),
          description: t(`${doc}.description`),
          url: localeUrl(locale, `/${doc}`),
          inLanguage: locale,
          dateModified: legalLastUpdated,
          isPartOf: { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: siteConfig.name },
          publisher: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url },
        }}
      />
    </article>
  );
}
