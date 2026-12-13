import type { ReactNode } from "react";
import type { ServiceType } from "@/config/pricing";
import type { SeoLocale } from "@/content/ui";
import type { Crumb } from "./Breadcrumbs";
import { Container, ContentBlocks, FaqList, LeadSection, SeoHero, type Block, type Faq } from "./blocks";

/** Standard layout of an SEO page: hero, content, extra sections, FAQ, lead form. */
export function SeoPage({
  locale,
  crumbs,
  eyebrow,
  title,
  intro,
  blocks,
  faqs = [],
  formId,
  formType,
  ctaLocation,
  ctaLabel,
  secondary,
  children,
  before,
}: {
  locale: SeoLocale;
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
  blocks: Block[];
  faqs?: Faq[];
  formId: string;
  formType?: ServiceType;
  ctaLocation: string;
  ctaLabel?: string;
  secondary?: { href: string; label: string };
  children?: ReactNode;
  before?: ReactNode;
}) {
  return (
    <>
      <SeoHero locale={locale} crumbs={crumbs} eyebrow={eyebrow} title={title} intro={intro} ctaLocation={ctaLocation} ctaLabel={ctaLabel} secondary={secondary} />
      <Container className="pb-20">
        {before}
        <ContentBlocks blocks={blocks} />
        {children}
        <FaqList locale={locale} items={faqs} />
      </Container>
      <LeadSection locale={locale} formId={formId} defaultType={formType} />
    </>
  );
}
