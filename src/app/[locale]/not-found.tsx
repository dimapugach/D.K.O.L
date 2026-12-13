import { useLocale, useTranslations } from "next-intl";
import { buttonClass } from "@/components/ui/button-styles";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");
  const locale = useLocale();
  return (
    <section className="grid min-h-[80vh] place-items-center px-4 pt-[var(--header-h)] text-center">
      <div>
        <p className="text-gradient text-8xl font-extrabold" dir="ltr">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">{t("title")}</h1>
        <p className="mt-3 text-muted">{t("text")}</p>
        <a href={`/${locale}`} className={buttonClass("primary", "md", "mt-8")}>
          {t("home")}
        </a>
      </div>
    </section>
  );
}
