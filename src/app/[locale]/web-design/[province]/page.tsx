import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid, ServiceSchema } from "@/components/seo/blocks";
import { provinceContent } from "@/content/locations";
import { serviceBySlug } from "@/content/services";
import { seoUi } from "@/content/ui";
import { provinceBySlug, provinces } from "@/data/canada-locations";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** English-only: always emits locale "en" (other locales get no pages). */
export function generateStaticParams() {
  return provinces.filter((p) => p.publicationStatus === "published" && provinceContent[p.slug]).map((p) => ({ locale: "en", province: p.slug }));
}

type Props = { params: Promise<{ locale: string; province: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, province } = await params;
  const content = provinceContent[province];
  if (locale !== "en" || !content) return {};
  return seoMeta({ locale, path: routes.provinceEn(province), title: content.metaTitle, description: content.metaDescription });
}

export default async function ProvincePage({ params }: Props) {
  const { province: slug, locale: raw } = await params;
  const locale = requireLocale(raw, ["en"] as const);
  const p = provinceBySlug(slug);
  const content = provinceContent[slug];
  if (!p || !content) notFound();
  const ui = seoUi.en;
  const cities = p.cities.map((c) => c.city);
  const published = p.cities.filter((c) => c.publicationStatus === "published");

  return (
    <SeoPage
      locale={locale}
      crumbs={[
        { name: ui.canada, path: routes.canadaEn },
        { name: p.province, path: routes.provinceEn(p.slug) },
      ]}
      eyebrow={`${p.province} · ${p.kind === "territory" ? "Territory" : "Province"}`}
      title={content.h1}
      intro={content.intro}
      blocks={[
        ...content.blocks,
        {
          h: `Communities we work with in ${p.province}`,
          p: [
            `We work remotely with businesses in ${cities.join(", ")} and other communities in ${p.province}. ${seoUi.en.remoteNote}`,
          ],
        },
      ]}
      faqs={content.faqs}
      formId={`province_${p.provinceCode.toLowerCase()}`}
      ctaLocation="province"
      secondary={p.languages.includes("fr") ? { href: `/fr${routes.provinceFr(p.slugFr)}`, label: "Version française" } : { href: `/en${routes.audit}`, label: ui.freeAudit }}
    >
      {published.length > 0 && (
        <LinkGrid title="City pages" links={published.map((c) => ({ href: `/en${routes.city(p.slug, c.slug)}`, title: `Web design in ${c.city}` }))} />
      )}
      <LinkGrid
        title={ui.servicesInProvince}
        links={p.availableServices.map((s) => serviceBySlug(s)).filter((s) => !!s).map((s) => ({ href: `/en${routes.service(s.slug)}`, title: s.name, text: s.short }))}
      />
      <LinkGrid title="Other provinces and territories" links={provinces.filter((o) => o.slug !== p.slug).map((o) => ({ href: `/en${routes.provinceEn(o.slug)}`, title: o.province }))} />
      <ServiceSchema
        locale={locale}
        name={`Web design in ${p.province}`}
        description={content.metaDescription}
        url={localeUrl(locale, routes.provinceEn(p.slug))}
        areaServed={[{ type: "State", name: p.province }]}
        serviceType="Web design and website development"
      />
    </SeoPage>
  );
}
