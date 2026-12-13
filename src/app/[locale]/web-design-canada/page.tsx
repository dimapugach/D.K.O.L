import type { Metadata } from "next";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid, ServiceSchema } from "@/components/seo/blocks";
import { canadaHub } from "@/content/locations";
import { services } from "@/content/services";
import { seoUi } from "@/content/ui";
import { provinces } from "@/data/canada-locations";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";


/** Exists only in "en": other locales are not generated (real 404). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };
const c = canadaHub.en;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return seoMeta({ locale, path: routes.canadaEn, title: c.metaTitle, description: c.metaDescription });
}

export default async function CanadaPage({ params }: Props) {
  const locale = requireLocale((await params).locale, ["en"] as const);
  const ui = seoUi.en;
  return (
    <SeoPage
      locale={locale}
      crumbs={[{ name: ui.canada, path: routes.canadaEn }]}
      eyebrow="Canada-wide · Based in Winnipeg"
      title={c.h1}
      intro={c.intro}
      blocks={c.blocks}
      faqs={c.faqs}
      formId="canada_hub"
      ctaLocation="canada_hub"
      secondary={{ href: `/en${routes.audit}`, label: ui.freeAudit }}
    >
      <LinkGrid
        title={ui.provincesTitle}
        links={provinces.filter((p) => p.publicationStatus === "published").map((p) => ({ href: `/en${routes.provinceEn(p.slug)}`, title: `Web design in ${p.province}` }))}
      />
      <LinkGrid title={ui.services} links={services.map((s) => ({ href: `/en${routes.service(s.slug)}`, title: s.name, text: s.short }))} />
      <ServiceSchema
        locale={locale}
        name="Web design and website development"
        description={c.metaDescription}
        url={localeUrl(locale, routes.canadaEn)}
        areaServed={[{ type: "Country", name: "Canada" }]}
      />
    </SeoPage>
  );
}
