import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Container, FaqList, LeadSection } from "@/components/seo/blocks";
import { buttonClass } from "@/components/ui/button-styles";
import { landingPages, lpBySlug, lpVariants, type Variant } from "@/content/landing-pages";
import { serviceBySlug } from "@/content/services";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** English-only: always emits locale "en" (other locales get no pages). */
export function generateStaticParams() {
  return landingPages.flatMap((p) => lpVariants(p).map((variant) => ({ locale: "en", slug: p.slug, variant })));
}

type Props = { params: Promise<{ locale: string; slug: string; variant: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, variant } = await params;
  const p = lpBySlug(slug);
  const v = p?.variants[variant as Variant];
  if (locale !== "en" || !p || !v) return {};
  // Ad landing pages are not for search: noindex, canonical to the clean URL.
  return seoMeta({ locale, path: routes.lp(p.slug), title: `${v.h1} | D.K.O.L`, description: v.sub, noindex: true });
}

const steps = [
  { t: "Tell us about your project", d: "Send the form — it takes a minute." },
  { t: "Free consultation", d: "We discuss your goals, pages and features." },
  { t: "Written estimate", d: "You receive the scope and an individual estimate." },
  { t: "Design and build", d: "You review the design before development." },
];

export default async function LandingPage({ params }: Props) {
  const { locale: raw, slug, variant } = await params;
  const locale = requireLocale(raw, ["en"] as const);
  const p = lpBySlug(slug);
  const v = p?.variants[variant as Variant];
  if (!p || !v) notFound();
  const service = serviceBySlug(p.service);
  const ui = seoUi.en;

  return (
    <div data-ab-variant={variant}>
      <section className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 start-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-blue/20 blur-[120px]" />
        <Container className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan ring-1 ring-white/10">{p.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">{v.h1}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{v.sub}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#lead-form" data-track="book_consultation" data-track-location={`lp_${variant}`} data-track-service={p.formType} className={buttonClass("primary", "lg")}>
              {ui.bookConsult}
              <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
            </a>
            <a href={`/en${routes.audit}`} className={buttonClass("ghost", "lg")}>{ui.freeAudit}</a>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.benefits.map((b) => (
              <li key={b} className="card3d flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-white/85">
                <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
                {b}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Container className="pb-16">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="card3d rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
              <span className="text-sm font-bold text-brand-cyan">0{i + 1}</span>
              <h3 className="mt-2 font-semibold text-white">{s.t}</h3>
              <p className="mt-1 text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-white/60">
          Prices and timelines are agreed individually after the consultation. Our portfolio shows design concepts, not client projects. {ui.remoteNote}
        </p>
        {service && <FaqList locale={locale} items={service.faqs} />}
      </Container>
      <LeadSection locale={locale} formId={`lp_${p.slug.replace(/-/g, "_")}`} defaultType={p.formType} submitLabel={ui.bookConsult} />
    </div>
  );
}
