import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LdJson } from "@/components/seo/LdJson";
import { Container, ContentBlocks, LeadSection, LinkGrid } from "@/components/seo/blocks";
import { postBySlug, posts } from "@/content/blog";
import { serviceBySlug } from "@/content/services";
import { seoUi } from "@/content/ui";
import { siteConfig } from "@/config/site";
import { routes } from "@/lib/routes";
import { localeUrl } from "@/lib/seo";
import { requireLocale, seoMeta } from "@/lib/seo-page";

export const dynamicParams = false;

/** English-only: always emits locale "en" (other locales get no pages). */
export function generateStaticParams() {
  return posts.map((p) => ({ locale: "en", slug: p.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = postBySlug(slug);
  if (locale !== "en" || !p) return {};
  return seoMeta({ locale, path: routes.post(p.slug), title: p.metaTitle, description: p.description, type: "article" });
}

export default async function PostPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = requireLocale(raw, ["en"] as const);
  const p = postBySlug(slug);
  if (!p) notFound();
  const ui = seoUi.en;
  const fmt = new Intl.DateTimeFormat("en-CA", { dateStyle: "long" });
  const url = localeUrl(locale, routes.post(p.slug));

  return (
    <>
      <article className="relative pb-20 pt-[calc(var(--header-h)+2.5rem)]">
        <Container className="max-w-3xl">
          <Breadcrumbs locale={locale} items={[{ name: ui.blog, path: routes.blog }, { name: p.title, path: routes.post(p.slug) }]} />
          <h1 className="mt-8 text-balance text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{p.title}</h1>
          <p className="mt-4 text-sm text-muted">
            {ui.published} <time dateTime={p.published}>{fmt.format(new Date(p.published))}</time> · {p.minutes} {ui.minutes} · D.K.O.L
          </p>
          <p className="mt-8 text-lg leading-relaxed text-white/85">{p.intro}</p>
          <div className="mt-12">
            <ContentBlocks blocks={p.sections} />
          </div>
          <LinkGrid
            title="Related services"
            links={p.services.map(serviceBySlug).filter((s) => !!s).map((s) => ({ href: `/en${routes.service(s.slug)}`, title: s.name, text: s.short }))}
          />
          <LinkGrid title="More articles" links={posts.filter((o) => o.slug !== p.slug).map((o) => ({ href: `/en${routes.post(o.slug)}`, title: o.title }))} />
        </Container>
      </article>
      <LdJson
        data={{
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          datePublished: p.published,
          dateModified: p.updated ?? p.published,
          inLanguage: "en-CA",
          mainEntityOfPage: url,
          url,
          image: `${siteConfig.url}/og.png`,
          author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
          publisher: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.svg` } },
        }}
      />
      <LeadSection locale={locale} formId={`blog_${p.slug.slice(0, 40).replace(/-/g, "_")}`} />
    </>
  );
}
