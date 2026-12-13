import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid, ServiceSchema } from "@/components/seo/blocks";
import { industryBySlug } from "@/content/industries";
import { serviceBySlug, services } from "@/content/services";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** English-only: always emits locale "en" (other locales get no pages). */
export function generateStaticParams() {
  return services.map((s) => ({ locale: "en", service: s.slug }));
}

type Props = { params: Promise<{ locale: string; service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, service } = await params;
  const s = serviceBySlug(service);
  if (locale !== "en" || !s) return {};
  return seoMeta({ locale, path: routes.service(s.slug), title: s.metaTitle, description: s.metaDescription });
}

export default async function ServicePage({ params }: Props) {
  const { locale: raw, service } = await params;
  const locale = requireLocale(raw, ["en"] as const);
  const s = serviceBySlug(service);
  if (!s) notFound();
  const ui = seoUi.en;
  const related = s.industries.map(industryBySlug).filter((i) => !!i);

  return (
    <SeoPage
      locale={locale}
      crumbs={[
        { name: ui.services, path: routes.services },
        { name: s.name, path: routes.service(s.slug) },
      ]}
      eyebrow={`${s.name} · Canada`}
      title={s.h1}
      intro={s.intro}
      blocks={s.blocks}
      faqs={s.faqs}
      formId={`service_${s.slug.replace(/-/g, "_")}`}
      formType={s.formType}
      ctaLocation="service"
      secondary={{ href: `/en${routes.audit}`, label: ui.freeAudit }}
    >
      <LinkGrid title="Industries" links={related.map((i) => ({ href: `/en${routes.industry(i.slug)}`, title: i.name }))} />
      <LinkGrid
        title="Other services"
        links={services.filter((o) => o.slug !== s.slug).map((o) => ({ href: `/en${routes.service(o.slug)}`, title: o.name }))}
      />
      <ServiceSchema
        locale={locale}
        name={s.name}
        description={s.metaDescription}
        url={localeUrl(locale, routes.service(s.slug))}
        areaServed={[{ type: "Country", name: "Canada" }]}
      />
    </SeoPage>
  );
}
