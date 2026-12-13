"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";
import { currentSectionId } from "./useActiveSection";
import { switchTarget } from "@/lib/routes";
import type { Locale } from "@/i18n/routing";

export const RESTORE_KEY = "dkol:restore-section";

export function LanguageSwitcher({ className, onSwitch }: { className?: string; onSwitch?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <nav aria-label={t("language")} className={className}>
      <ul dir="ltr" className="flex items-center rounded-full border border-white/10 bg-white/[0.05] p-1 text-xs font-bold">
        {routing.locales.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                href={active ? pathname : switchTarget(pathname, l as Locale)}
                locale={l}
                scroll={false}
                hrefLang={l === "en" ? "en-CA" : l === "fr" ? "fr-CA" : l}
                lang={l}
                aria-current={active ? "true" : undefined}
                aria-label={t(`languageNames.${l}`)}
                onClick={() => {
                  if (active) return;
                  track("language_change", { from_language: locale, to_language: l });
                  document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
                  document.documentElement.classList.add("lang-switching");
                  window.setTimeout(() => document.documentElement.classList.remove("lang-switching"), 1200);
                  try {
                    const id = currentSectionId();
                    if (id) sessionStorage.setItem(RESTORE_KEY, id);
                  } catch {}
                  onSwitch?.();
                }}
                className={cn(
                  "grid h-9 min-w-11 place-items-center rounded-full px-2.5 uppercase tracking-wider transition-colors",
                  active ? "bg-white text-ink-950" : "text-white/75 hover:text-white",
                )}
              >
                {l}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
