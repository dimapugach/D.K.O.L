"use client";

import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { phoneHref, siteConfig } from "@/config/site";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { navItems } from "@/lib/sections";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/button-styles";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useActiveSection } from "./useActiveSection";

const ids = navItems.map((n) => n.id);

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids, isHome);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const href = (id: string) => (isHome ? (id === "home" ? "#home" : `#${id}`) : id === "home" ? `/${locale}` : `/${locale}#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-white/[0.08] bg-ink-950/75 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href={href("home")} className="shrink-0 rounded-md text-white" aria-label="D.K.O.L — home">
          <Logo />
        </a>

        <nav aria-label={t("mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = isHome && active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={href(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-3.5",
                      isActive ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {t(item.key)}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-0.5 origin-center rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {siteConfig.contact.phone && (
            <a href={phoneHref(siteConfig.contact.phone)} className="hidden items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white xl:inline-flex">
              <Phone aria-hidden="true" className="h-4 w-4" />
              <bdi dir="ltr">{siteConfig.contact.phone}</bdi>
            </a>
          )}
          <LanguageSwitcher className="hidden sm:block" />
          <a href={href("contact")} data-track="click_get_quote" data-track-location="header" className={buttonClass("primary", "sm", "max-md:hidden")}>
            {t("quote")}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-white/[0.06] bg-ink-950/95 px-5 pb-10 pt-6 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label={t("mainNav")}>
          <ul className="flex flex-col">
            {navItems.map((item, i) => (
              <li key={item.id} style={{ animation: open ? `dialog-in 0.4s ${i * 40}ms both` : undefined }}>
                <a
                  href={href(item.id)}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.06] py-4 text-2xl font-bold text-white"
                >
                  {t(item.key)}
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-white/40 rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-muted">{t("language")}</span>
            <LanguageSwitcher onSwitch={() => setOpen(false)} />
          </div>
          <a href={href("contact")} data-track="click_get_quote" data-track-location="mobile_menu" onClick={() => setOpen(false)} className={buttonClass("primary", "lg", "w-full")}>
            {t("quote")}
          </a>
        </div>
      </div>
    </header>
  );
}
