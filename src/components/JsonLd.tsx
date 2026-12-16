import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { localeUrl } from "@/lib/seo";

const serviceKeys = ["landing", "business", "ecommerce", "catalog", "redesign", "support"] as const;

/** Organization + WebSite + Service + FAQPage structured data for the home page. */
export async function JsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const orgId = `${siteConfig.url}/#organization`;
  const sameAs = Object.values(siteConfig.social).filter(Boolean);

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: siteConfig.name,
    alternateName: ["DKOL", "DKOL Web Design"],
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.svg`,
    description: t("footer.description"),
    slogan: siteConfig.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.country,
    },
    knowsLanguage: ["en", "fr", "ru", "he"],
  };
  if (siteConfig.contact.email || siteConfig.contact.phone) {
    organization.contactPoint = {
      "@type": "ContactPoint",
      contactType: "sales",
      availableLanguage: ["English", "Russian", "Hebrew"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: siteConfig.openingHours.days,
        opens: siteConfig.openingHours.opens,
        closes: siteConfig.openingHours.closes,
      },
      ...(siteConfig.contact.email && { email: siteConfig.contact.email }),
      ...(siteConfig.contact.phone && { telephone: siteConfig.contact.phone }),
    };
  }
  if (sameAs.length) organization.sameAs = sameAs;

  const graph = [
    organization,
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: "DKOL",
      inLanguage: locale,
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      url: localeUrl(locale),
      name: t("meta.title"),
      description: t("meta.description"),
      inLanguage: locale,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    ...serviceKeys.map((k) => ({
      "@type": "Service",
      name: t(`services.items.${k}.title`),
      description: t(`services.items.${k}.short`),
      serviceType: t(`services.items.${k}.title`),
      provider: { "@id": orgId },
      url: `${localeUrl(locale)}#services`,
    })),
    {
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: (t.raw("faq.items") as { q: string; a: string }[]).map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
