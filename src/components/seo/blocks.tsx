import type { ReactNode } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { buttonClass } from "@/components/ui/button-styles";
import { ContactForm } from "@/components/forms/ContactForm";
import type { ServiceType } from "@/config/pricing";
import { seoUi, type SeoLocale } from "@/content/ui";
import { siteConfig } from "@/config/site";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { LdJson } from "./LdJson";

export type Faq = { q: string; a: string };
export type Block = { h: string; p?: string[]; list?: string[] };
export type LinkCard = { href: string; title: string; text?: string };

export function SeoHero({
  locale,
  crumbs,
  eyebrow,
  title,
  intro,
  ctaLabel,
  ctaLocation,
  secondary,
}: {
  locale: SeoLocale;
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
  ctaLabel?: string;
  ctaLocation: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-[calc(var(--header-h)+2.5rem)] sm:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 start-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-blue/15 blur-[120px] rtl:translate-x-1/2" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs locale={locale} items={crumbs} />
        <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan ring-1 ring-white/10">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </p>
        <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted">{intro}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#lead-form" data-track="click_get_quote" data-track-location={ctaLocation} className={buttonClass("primary", "lg")}>
            {ctaLabel ?? seoUi[locale].getQuote}
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </a>
          {secondary && (
            <a href={secondary.href} className={buttonClass("ghost", "lg")}>
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-12">
      {blocks.map((b) => (
        <section key={b.h}>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">{b.h}</h2>
          {b.p?.map((p, i) => (
            <p key={i} className="mt-4 text-pretty leading-relaxed text-white/75">{p}</p>
          ))}
          {b.list && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {b.list.map((item) => (
                <li key={item} className="card3d flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-white/85">
                  <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function FaqList({ locale, items }: { locale: SeoLocale; items: Faq[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="seo-faq" className="mt-16">
      <h2 id="seo-faq" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{seoUi[locale].faqTitle}</h2>
      <div className="card3d card3d-flat mt-6 divide-y divide-white/[0.07] rounded-3xl border border-white/[0.07] bg-white/[0.03]">
        {items.map((f) => (
          <details key={f.q} className="group p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-white/60 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-relaxed text-white/75">{f.a}</p>
          </details>
        ))}
      </div>
      <LdJson
        data={{
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}

export function LinkGrid({ title, links }: { title: string; links: LinkCard[] }) {
  if (!links.length) return null;
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="card3d group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 transition-colors hover:border-brand-blue/40 hover:bg-white/[0.06]">
              <span className="flex items-start justify-between gap-3 font-semibold text-white">
                {l.title}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/50 group-hover:text-white" />
              </span>
              {l.text && <span className="mt-2 text-sm leading-relaxed text-muted">{l.text}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Lead form block used at the bottom of every SEO page. */
export function LeadSection({
  locale,
  formId,
  defaultType,
  title,
  text,
  submitLabel,
}: {
  locale: SeoLocale;
  formId: string;
  defaultType?: ServiceType;
  title?: string;
  text?: string;
  submitLabel?: string;
}) {
  const ui = seoUi[locale];
  return (
    <section id="lead-form" aria-labelledby="lead-form-title" className="relative scroll-mt-24 bg-ink-900/60 py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="lead-form-title" className="text-3xl font-extrabold tracking-tight text-white">{title ?? ui.formTitle}</h2>
            <p className="mt-4 leading-relaxed text-muted">{text ?? ui.formText}</p>
            <p className="mt-6 text-sm leading-relaxed text-white/60">{ui.remoteNote}</p>
            {siteConfig.contact.email && (
              <a href={`mailto:${siteConfig.contact.email}`} className="mt-6 inline-block font-semibold text-white underline underline-offset-4">
                {siteConfig.contact.email}
              </a>
            )}
          </div>
          <div className="card3d card3d-flat relative rounded-3xl border border-white/[0.08] bg-ink-800/60 p-5 sm:p-8">
            <ContactForm formId={formId} idPrefix="lf" compact defaultType={defaultType} submitLabel={submitLabel} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServiceSchema({
  locale,
  name,
  description,
  url,
  areaServed,
  serviceType,
}: {
  locale: SeoLocale;
  name: string;
  description: string;
  url: string;
  areaServed: Array<{ type: "Country" | "State" | "City"; name: string }>;
  serviceType?: string;
}) {
  return (
    <LdJson
      data={{
        "@type": "Service",
        name,
        description,
        url,
        inLanguage: locale,
        serviceType: serviceType ?? name,
        provider: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url },
        areaServed: areaServed.map((a) => ({ "@type": a.type === "State" ? "AdministrativeArea" : a.type, name: a.name })),
      }}
    />
  );
}
