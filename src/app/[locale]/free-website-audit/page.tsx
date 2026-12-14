import type { Metadata } from "next";
import { AuditForm } from "@/components/forms/AuditForm";
import { Container, ContentBlocks, FaqList, SeoHero } from "@/components/seo/blocks";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { requireLocale, seoMeta } from "@/lib/seo-page";


/** Exists only in "en": other locales are not generated (real 404). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };
const title = "Free Website Review for Canadian Businesses | D.K.O.L";
const description = "Request a free, no-obligation review of your website: design, mobile experience, speed, forms and basic SEO. Send your website address and we will reply by email.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return seoMeta({ locale, path: routes.audit, title, description });
}

export default async function AuditPage({ params }: Props) {
  const locale = requireLocale((await params).locale, ["en"] as const);
  return (
    <>
      <SeoHero
        locale={locale}
        crumbs={[{ name: seoUi.en.freeAudit, path: routes.audit }]}
        eyebrow="Free · No obligation"
        title="Free Website Review"
        intro="Not sure why your website does not bring enquiries? Send us the address. We will look at it the way a customer and a search engine would, and reply by email with what we noticed."
        ctaLabel="Request my free review"
        ctaLocation="audit_hero"
      />
      <Container className="pb-16">
        <ContentBlocks
          blocks={[
            {
              h: "What we look at",
              list: [
                "First impression and clarity of your offer",
                "Mobile experience on a small screen",
                "Loading speed and heavy elements",
                "Contact forms and calls to action",
                "Page titles, descriptions and headings",
                "Indexing basics: sitemap, robots.txt, HTTPS",
              ],
            },
            {
              h: "What you receive",
              p: [
                "A short, plain-language summary of our observations by email, with the issues we think matter most. There is no obligation to order anything from us, and we will not add you to a mailing list unless you tick the box in the form.",
                "The review is based on what we can see from the outside. It is not a security audit or an accessibility certification.",
              ],
            },
          ]}
        />
      </Container>
      <section id="lead-form" aria-labelledby="audit-form-title" className="scroll-mt-24 bg-ink-900/60 py-20">
        <Container>
          <h2 id="audit-form-title" className="text-3xl font-extrabold tracking-tight text-white">Request your free review</h2>
          <p className="mt-3 max-w-2xl text-muted">{seoUi.en.remoteNote}</p>
          <div className="card3d card3d-flat mt-8 rounded-3xl border border-white/[0.08] bg-ink-800/60 p-5 sm:p-8">
            <AuditForm />
          </div>
        </Container>
      </section>
      <Container className="pb-24">
        <FaqList
          locale={locale}
          items={[
            { q: "Is the review really free?", a: "Yes. The review is free and there is no obligation to order anything." },
            { q: "Do you need access to my website?", a: "No. We review what is publicly visible. If you later want a deeper technical review, we will discuss access separately." },
            { q: "Can you review a website you did not build?", a: "Yes — most reviews are of websites built by someone else." },
          ]}
        />
      </Container>
    </>
  );
}
