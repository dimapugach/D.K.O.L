import { ChevronRight } from "lucide-react";
import { localeUrl } from "@/lib/seo";
import { seoUi, type SeoLocale } from "@/content/ui";
import { LdJson } from "./LdJson";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail + BreadcrumbList structured data. Home is added automatically. */
export function Breadcrumbs({ locale, items }: { locale: SeoLocale; items: Crumb[] }) {
  const all: Crumb[] = [{ name: seoUi[locale].home, path: "" }, ...items];
  return (
    <>
      <nav aria-label={seoUi[locale].breadcrumb} className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path || "home"} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-white/85">{c.name}</span>
                ) : (
                  <a href={`/${locale}${c.path}`} className="hover:text-white">{c.name}</a>
                )}
                {!last && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/35" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <LdJson
        data={{
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: localeUrl(locale, c.path) })),
        }}
      />
    </>
  );
}
