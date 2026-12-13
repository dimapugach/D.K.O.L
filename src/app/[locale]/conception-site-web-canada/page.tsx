import type { Metadata } from "next";
import { SeoPage } from "@/components/seo/SeoPage";
import { LinkGrid, ServiceSchema } from "@/components/seo/blocks";
import { canadaHub } from "@/content/locations";
import { seoUi } from "@/content/ui";
import { provinces } from "@/data/canada-locations";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";


/** Exists only in "fr": other locales are not generated (real 404). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "fr" }];
}

type Props = { params: Promise<{ locale: string }> };
const c = canadaHub.fr;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "fr") return {};
  return seoMeta({ locale, path: routes.canadaFr, title: c.metaTitle, description: c.metaDescription });
}

export default async function CanadaPageFr({ params }: Props) {
  const locale = requireLocale((await params).locale, ["fr"] as const);
  const ui = seoUi.fr;
  return (
    <SeoPage
      locale={locale}
      crumbs={[{ name: ui.canada, path: routes.canadaFr }]}
      eyebrow="Partout au Canada · Établie à Winnipeg"
      title={c.h1}
      intro={c.intro}
      blocks={c.blocks}
      faqs={c.faqs}
      formId="canada_hub_fr"
      ctaLocation="canada_hub_fr"
    >
      <LinkGrid
        title={ui.provincesTitle}
        links={provinces
          .filter((p) => p.publicationStatus === "published")
          .map((p) =>
            p.languages.includes("fr")
              ? { href: `/fr${routes.provinceFr(p.slugFr)}`, title: `Conception Web — ${p.provinceFr}` }
              : { href: `/en${routes.provinceEn(p.slug)}`, title: `${p.provinceFr}`, text: "Page en anglais" },
          )}
      />
      <ServiceSchema
        locale={locale}
        name="Conception et développement de sites Web"
        description={c.metaDescription}
        url={localeUrl(locale, routes.canadaFr)}
        areaServed={[{ type: "Country", name: "Canada" }]}
      />
    </SeoPage>
  );
}
