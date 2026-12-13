import type { Metadata } from "next";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid } from "@/components/seo/blocks";
import { industries } from "@/content/industries";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { requireLocale, seoMeta } from "@/lib/seo-page";


/** Exists only in "en": other locales are not generated (real 404). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };
const title = "Website Design by Industry | D.K.O.L Canada";
const description = "What a website needs for restaurants, contractors, clinics, salons, law firms, retailers, non-profits and more — and how D.K.O.L can build it.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return seoMeta({ locale, path: routes.industries, title, description });
}

export default async function IndustriesIndex({ params }: Props) {
  const locale = requireLocale((await params).locale, ["en"] as const);
  return (
    <SeoPage
      locale={locale}
      crumbs={[{ name: seoUi.en.industries, path: routes.industries }]}
      eyebrow="Industries"
      title="Websites Planned for Your Industry"
      intro="Every industry has its own questions that customers ask before they call. These guides describe what a website typically needs in each field. Our portfolio shows design concepts, not client projects."
      blocks={[]}
      formId="industries_index"
      ctaLocation="industries_index"
    >
      <LinkGrid title="Industries" links={industries.map((i) => ({ href: `/en${routes.industry(i.slug)}`, title: i.name }))} />
    </SeoPage>
  );
}
