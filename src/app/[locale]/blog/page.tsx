import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/seo/blocks";
import { posts } from "@/content/blog";
import { seoUi } from "@/content/ui";
import { routes } from "@/lib/routes";
import { requireLocale, seoMeta } from "@/lib/seo-page";


/** Exists only in "en": other locales are not generated (real 404). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "en" }];
}

type Props = { params: Promise<{ locale: string }> };
const title = "Blog — Websites, SEO and Online Marketing for Canadian Businesses | D.K.O.L";
const description = "Practical articles about websites, landing pages, bilingual sites, SEO and launching online for Canadian small businesses.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return seoMeta({ locale, path: routes.blog, title, description });
}

export default async function BlogIndex({ params }: Props) {
  const locale = requireLocale((await params).locale, ["en"] as const);
  const ui = seoUi.en;
  const fmt = new Intl.DateTimeFormat("en-CA", { dateStyle: "long" });
  return (
    <section className="relative pb-24 pt-[calc(var(--header-h)+2.5rem)]">
      <Container>
        <Breadcrumbs locale={locale} items={[{ name: ui.blog, path: routes.blog }]} />
        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Blog</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="flex h-full flex-col rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6">
                <p className="text-xs text-muted">
                  <time dateTime={p.published}>{fmt.format(new Date(p.published))}</time> · {p.minutes} {ui.minutes}
                </p>
                <h2 className="mt-3 text-xl font-bold text-white">
                  <a href={`/en${routes.post(p.slug)}`} className="hover:text-brand-cyan">{p.title}</a>
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-white/70">{p.description}</p>
                <a href={`/en${routes.post(p.slug)}`} className="mt-5 text-sm font-semibold text-brand-cyan" aria-label={`${ui.readMore}: ${p.title}`}>
                  {ui.readMore} →
                </a>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
