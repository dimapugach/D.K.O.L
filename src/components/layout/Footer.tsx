import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { phoneHref, siteConfig } from "@/config/site";
import { navItems } from "@/lib/sections";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CurrentYear } from "./CurrentYear";
import { CookieSettingsButton } from "@/components/analytics/ConsentBanner";
import { hasAnyTracking } from "@/config/integrations";

const serviceKeys = ["landing", "business", "ecommerce", "catalog", "redesign", "support"] as const;

/** English service pages for each home-page service card. */
const servicePage: Record<(typeof serviceKeys)[number], string> = {
  landing: "landing-page-design",
  business: "business-websites",
  ecommerce: "ecommerce-development",
  catalog: "product-catalog",
  redesign: "website-redesign",
  support: "website-maintenance",
};

/** Internal links to the SEO pages (most exist in English only). */
const explore: Record<string, Array<{ href: string; label: string; lang?: string }>> = {
  en: [
    { href: "/en/web-design-canada", label: "Web Design Canada" },
    { href: "/en/web-design/manitoba/winnipeg", label: "Web Design Winnipeg" },
    { href: "/en/services", label: "All services" },
    { href: "/en/industries", label: "Industries" },
    { href: "/en/blog", label: "Blog" },
    { href: "/en/free-website-audit", label: "Free Website Review" },
  ],
  fr: [
    { href: "/fr/conception-site-web-canada", label: "Conception Web au Canada" },
    { href: "/fr/conception-site-web/quebec", label: "Conception Web au Québec" },
    { href: "/en/free-website-audit", label: "Free Website Review", lang: "en" },
  ],
  other: [
    { href: "/en/web-design-canada", label: "Web Design Canada", lang: "en" },
    { href: "/en/blog", label: "Blog", lang: "en" },
    { href: "/en/free-website-audit", label: "Free Website Review", lang: "en" },
  ],
};

export async function Footer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const { phone, email } = siteConfig.contact;
  const home = `/${locale}`;

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-950 pb-28 pt-16 sm:pb-12">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 start-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-3xl rtl:translate-x-1/2" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div className="max-w-sm">
          <a href={home} className="inline-block rounded-md text-white">
            <Logo />
          </a>
          <p className="mt-5 text-sm leading-relaxed text-muted">{t("footer.description")}</p>
          <div className="mt-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-white/50">{t("footer.language")}</p>
            <LanguageSwitcher className="inline-block" />
          </div>
        </div>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="text-sm font-bold uppercase tracking-widest text-white/90">{t("footer.navigation")}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((n) => (
              <li key={n.id}>
                <a className="text-muted transition-colors hover:text-white" href={n.id === "home" ? home : `${home}#${n.id}`}>
                  {t(`nav.${n.key}`)}
                </a>
              </li>
            ))}
          </ul>
          <h2 id="footer-explore" className="mt-8 text-sm font-bold uppercase tracking-widest text-white/90">{t("footer.explore")}</h2>
          <ul aria-labelledby="footer-explore" className="mt-4 space-y-3 text-sm">
            {(explore[locale] ?? explore.other).map((l) => (
              <li key={l.href}>
                <a className="text-muted transition-colors hover:text-white" href={l.href} lang={l.lang} hrefLang={l.lang}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-sm font-bold uppercase tracking-widest text-white/90">{t("footer.services")}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceKeys.map((k) => (
              <li key={k}>
                <a className="text-muted transition-colors hover:text-white" href={locale === "en" ? `/en/services/${servicePage[k]}` : `${home}#services`}>
                  {t(`services.items.${k}.title`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/90">{t("footer.contact")}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {email && (
              <li>
                <a href={`mailto:${email}`} className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-white">
                  <Mail aria-hidden="true" className="h-4 w-4 text-brand-cyan" />
                  <bdi dir="ltr">{email}</bdi>
                </a>
              </li>
            )}
            {phone && (
              <li>
                <a href={phoneHref(phone)} className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-white">
                  <Phone aria-hidden="true" className="h-4 w-4 text-brand-cyan" />
                  <bdi dir="ltr">{phone}</bdi>
                </a>
              </li>
            )}
            <li className="flex items-start gap-2.5 text-muted">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
              <span>
                <span className="sr-only">{t("contact.locationLabel")}: </span>
                {t("contact.location")}
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-muted">
              <Globe aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
              <span>
                {t("contact.provincesTitle")}
                <span className="block text-xs" dir="ltr">{t("contact.provinces")}</span>
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-muted">
              <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
              <span>
                <span className="sr-only">{t("contact.hoursLabel")}: </span>
                {t("contact.hours")}
              </span>
            </li>
          </ul>
          <h2 className="mt-8 text-sm font-bold uppercase tracking-widest text-white/90">{t("footer.legal")}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a className="text-muted hover:text-white" href={`${home}/privacy`}>{t("footer.privacy")}</a></li>
            <li><a className="text-muted hover:text-white" href={`${home}/terms`}>{t("footer.terms")}</a></li>
            <li><a className="text-muted hover:text-white" href={`${home}/accessibility`}>{t("footer.accessibility")}</a></li>
            <li><a className="text-muted hover:text-white" href={`${home}/cookies`}>{t("footer.cookies")}</a></li>
            {hasAnyTracking && <li><CookieSettingsButton label={t("footer.cookieSettings")} /></li>}
          </ul>
        </div>
      </div>
      <div className="relative mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-white/[0.07] px-4 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © <CurrentYear /> <bdi dir="ltr">D.K.O.L</bdi>. {t("footer.rights")}
        </p>
        <p dir="ltr" className="[unicode-bidi:isolate]">{siteConfig.tagline}</p>
      </div>
    </footer>
  );
}
