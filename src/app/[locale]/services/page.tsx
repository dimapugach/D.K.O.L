import type { Metadata } from "next";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid } from "@/components/seo/blocks";
import { services } from "@/content/services";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { requireLocale, seoMeta } from "@/lib/seo-page";


/** Exists only in "en": other locales are not generated (real 404). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };
const title = "Web Design & Development Services | D.K.O.L Canada";
const description = "Web design, website development, landing pages, online stores, redesign, maintenance, SEO and multilingual websites for Canadian businesses.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return seoMeta({ locale, path: routes.services, title, description });
}

export default async function ServicesIndex({ params }: Props) {
  const locale = requireLocale((await params).locale, ["en"] as const);
  return (
    <SeoPage
      locale={locale}
      crumbs={[{ name: seoUi.en.services, path: routes.services }]}
      eyebrow="Services"
      title="Web Design and Development Services"
      intro="From a single landing page to an online store, every project is planned around your business goals and priced individually after a short conversation."
      blocks={[]}
      formId="services_index"
      ctaLocation="services_index"
    >
      <LinkGrid title="All services" links={services.map((s) => ({ href: `/en${routes.service(s.slug)}`, title: s.name, text: s.short }))} />
    </SeoPage>
  );
}
