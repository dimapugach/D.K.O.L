import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid, ServiceSchema } from "@/components/seo/blocks";
import { winnipeg, type LocationContent } from "@/content/locations";
import { services } from "@/content/services";
import { seoUi } from "@/content/ui";
import { publishedCities } from "@/data/canada-locations";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** Only cities with their own unique content get a page. */
const cityContent: Record<string, LocationContent> = { winnipeg };

/** English-only: always emits locale "en" and only cities with unique content. */
export function generateStaticParams() {
  return publishedCities()
    .filter((c) => cityContent[c.city.slug])
    .map((c) => ({ locale: "en", province: c.province.slug, city: c.city.slug }));
}

type Props = { params: Promise<{ locale: string; province: string; city: string }> };

const find = (province: string, city: string) => publishedCities().find((c) => c.province.slug === province && c.city.slug === city);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, province, city } = await params;
  const content = cityContent[city];
  if (locale !== "en" || !content || !find(province, city)) return {};
  return seoMeta({ locale, path: routes.city(province, city), title: content.metaTitle, description: content.metaDescription });
}

export default async function CityPage({ params }: Props) {
  const { locale: raw, province, city } = await params;
  const locale = requireLocale(raw, ["en"] as const);
  const match = find(province, city);
  const content = cityContent[city];
  if (!match || !content) notFound();
  const ui = seoUi.en;
  const { province: p, city: c } = match;

  return (
    <SeoPage
      locale={locale}
      crumbs={[
        { name: ui.canada, path: routes.canadaEn },
        { name: p.province, path: routes.provinceEn(p.slug) },
        { name: c.city, path: routes.city(p.slug, c.slug) },
      ]}
      eyebrow={`${c.city}, ${p.province}`}
      title={content.h1}
      intro={content.intro}
      blocks={content.blocks}
      faqs={content.faqs}
      formId={`city_${c.slug}`}
      ctaLocation="city"
      secondary={{ href: `/en${routes.audit}`, label: ui.freeAudit }}
    >
      <LinkGrid title={ui.services} links={services.map((s) => ({ href: `/en${routes.service(s.slug)}`, title: s.name, text: s.short }))} />
      <ServiceSchema
        locale={locale}
        name={`Web design in ${c.city}`}
        description={content.metaDescription}
        url={localeUrl(locale, routes.city(p.slug, c.slug))}
        areaServed={[{ type: "City", name: `${c.city}, ${p.provinceCode}` }]}
        serviceType="Web design and website development"
      />
    </SeoPage>
  );
}
