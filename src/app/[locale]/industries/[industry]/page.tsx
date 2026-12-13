import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid } from "@/components/seo/blocks";
import { industries, industryBySlug } from "@/content/industries";
import { serviceBySlug } from "@/content/services";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** English-only: always emits locale "en" (other locales get no pages). */
export function generateStaticParams() {
  return industries.map((i) => ({ locale: "en", industry: i.slug }));
}

type Props = { params: Promise<{ locale: string; industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, industry } = await params;
  const i = industryBySlug(industry);
  if (locale !== "en" || !i) return {};
  return seoMeta({ locale, path: routes.industry(i.slug), title: i.metaTitle, description: i.metaDescription });
}

export default async function IndustryPage({ params }: Props) {
  const { locale: raw, industry } = await params;
  const locale = requireLocale(raw, ["en"] as const);
  const i = industryBySlug(industry);
  if (!i) notFound();
  const ui = seoUi.en;
  return (
    <SeoPage
      locale={locale}
      crumbs={[
        { name: ui.industries, path: routes.industries },
        { name: i.name, path: routes.industry(i.slug) },
      ]}
      eyebrow={i.name}
      title={i.h1}
      intro={i.intro}
      blocks={[
        { h: "What the website usually needs", list: i.needs },
        { h: "Typical page structure", list: i.pages },
        { h: "Good to know", p: [i.note] },
      ]}
      faqs={i.faqs}
      formId={`industry_${i.slug.replace(/-/g, "_")}`}
      formType={i.formType}
      ctaLocation="industry"
      secondary={{ href: "/en#portfolio", label: "See design concepts" }}
    >
      <LinkGrid
        title="Related services"
        links={i.services.map(serviceBySlug).filter((s) => !!s).map((s) => ({ href: `/en${routes.service(s.slug)}`, title: s.name, text: s.short }))}
      />
    </SeoPage>
  );
}
