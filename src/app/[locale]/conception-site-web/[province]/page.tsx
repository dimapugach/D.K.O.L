import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoPage } from "@/components/seo/SeoPage";
import { ServiceSchema } from "@/components/seo/blocks";
import { quebecFr, type LocationContent } from "@/content/locations";
import { seoUi } from "@/content/ui";
import { provinces } from "@/data/canada-locations";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** French province pages: only provinces with French content. */
const frContent: Record<string, LocationContent> = { quebec: quebecFr };

/** French-only: always emits locale "fr". */
export function generateStaticParams() {
  return provinces.filter((p) => p.languages.includes("fr") && frContent[p.slugFr]).map((p) => ({ locale: "fr", province: p.slugFr }));
}

type Props = { params: Promise<{ locale: string; province: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, province } = await params;
  const content = frContent[province];
  if (locale !== "fr" || !content) return {};
  return seoMeta({ locale, path: routes.provinceFr(province), title: content.metaTitle, description: content.metaDescription });
}

export default async function ProvincePageFr({ params }: Props) {
  const { locale: raw, province } = await params;
  const locale = requireLocale(raw, ["fr"] as const);
  const p = provinces.find((x) => x.slugFr === province);
  const content = frContent[province];
  if (!p || !content) notFound();
  const ui = seoUi.fr;
  return (
    <SeoPage
      locale={locale}
      crumbs={[
        { name: ui.canada, path: routes.canadaFr },
        { name: p.provinceFr, path: routes.provinceFr(p.slugFr) },
      ]}
      eyebrow={`${p.provinceFr} · Sites bilingues`}
      title={content.h1}
      intro={content.intro}
      blocks={[...content.blocks, { h: "Nous travaillons à distance", p: [ui.remoteNote] }]}
      faqs={content.faqs}
      formId={`province_${p.provinceCode.toLowerCase()}_fr`}
      ctaLocation="province_fr"
      secondary={{ href: `/en${routes.provinceEn(p.slug)}`, label: "English version" }}
    >
      <ServiceSchema
        locale={locale}
        name={`Conception de sites Web — ${p.provinceFr}`}
        description={content.metaDescription}
        url={localeUrl(locale, routes.provinceFr(p.slugFr))}
        areaServed={[{ type: "State", name: p.provinceFr }]}
        serviceType="Conception et développement de sites Web"
      />
    </SeoPage>
  );
}
