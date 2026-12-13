"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { integrations } from "@/config/integrations";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";
import { captureAttribution, persistAttribution } from "@/lib/attribution";
import { pageType, track } from "@/lib/analytics";

type W = Window & {
  dataLayer: unknown[];
  gtag: (...a: unknown[]) => void;
  fbq?: ((...a: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
  _fbq?: unknown;
  clarity?: ((...a: unknown[]) => void) & { q?: unknown[] };
};

const loaded = new Set<string>();

function addScript(id: string, src: string) {
  if (loaded.has(id) || document.getElementById(id)) return;
  loaded.add(id);
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadTags(c: Consent) {
  const w = window as unknown as W;
  const { gtmId, gaId, adsId, clarityId, metaPixelId } = integrations;

  if (gtmId && (c.analytics || c.marketing)) {
    if (!loaded.has("gtm")) w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript("gtm", `https://www.googletagmanager.com/gtm.js?id=${gtmId}`);
  } else if (!gtmId && ((gaId && c.analytics) || (adsId && c.marketing))) {
    if (!loaded.has("gtag")) {
      w.gtag("js", new Date());
      addScript("gtag", `https://www.googletagmanager.com/gtag/js?id=${gaId || adsId}`);
    }
    if (gaId && c.analytics && !loaded.has("cfg-ga")) {
      loaded.add("cfg-ga");
      w.gtag("config", gaId, { send_page_view: false }); // page_view is sent by track()
    }
    if (adsId && c.marketing && !loaded.has("cfg-ads")) {
      loaded.add("cfg-ads");
      w.gtag("config", adsId);
    }
  }

  if (clarityId && c.analytics && !loaded.has("clarity")) {
    const q: unknown[] = [];
    const fn = ((...a: unknown[]) => q.push(a)) as W["clarity"] & object;
    fn.q = q;
    w.clarity = w.clarity ?? fn;
    addScript("clarity", `https://www.clarity.ms/tag/${clarityId}`);
    w.clarity?.("consent");
  }

  if (metaPixelId && c.marketing && !loaded.has("fbq")) {
    if (!w.fbq) {
      const n = function (...a: unknown[]) {
        if (n.callMethod) (n.callMethod as (...x: unknown[]) => void)(...a);
        else n.queue!.push(a);
      } as NonNullable<W["fbq"]>;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      w.fbq = n;
      w._fbq = n;
    }
    addScript("fbq", "https://connect.facebook.net/en_US/fbevents.js");
    w.fbq!("init", metaPixelId);
    w.fbq!("track", "PageView");
  }
}

export function Analytics() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  // Consent → load tags; attribution capture.
  useEffect(() => {
    captureAttribution();
    const c = readConsent();
    if (c) loadTags(c);
    const onConsent = (e: Event) => {
      loadTags((e as CustomEvent<Consent>).detail);
      persistAttribution();
      // Send the page_view that was skipped while consent was pending.
      if ((e as CustomEvent<Consent>).detail.analytics) {
        track("page_view", { page_type: pageType(location.pathname), page_path: location.pathname });
      }
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  // page_view on every route change (once per path).
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const variant = document.querySelector<HTMLElement>("[data-ab-variant]")?.dataset.abVariant;
    track("page_view", { page_type: pageType(pathname), page_path: pathname, variant });
  }, [pathname]);

  // Scroll depth, per page.
  useEffect(() => {
    const fired = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max <= 0) return;
      const pct = (scrollY / max) * 100;
      for (const mark of [50, 90]) {
        if (pct >= mark && !fired.has(mark)) {
          fired.add(mark);
          track(mark === 50 ? "scroll_50" : "scroll_90", { page_type: pageType(pathname) });
        }
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Click + form-start delegation.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a,button");
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      const pt = pageType(location.pathname);
      if (href.startsWith("mailto:")) return track("click_email", { page_type: pt });
      if (href.startsWith("tel:")) return track("click_phone", { page_type: pt });
      const name = el.dataset.track as Parameters<typeof track>[0] | undefined;
      if (name) track(name, { page_type: pt, location: el.dataset.trackLocation, service_type: el.dataset.trackService });
    };
    const onFocus = (e: FocusEvent) => {
      const form = (e.target as HTMLElement | null)?.closest<HTMLFormElement>("form[data-form-id]");
      if (!form) return;
      const id = form.dataset.formId!;
      track("form_start", { form_id: id, page_type: pageType(location.pathname) }, { once: `form_start:${id}:${location.pathname}` });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  // Pricing section seen.
  useEffect(() => {
    const el = document.getElementById("pricing");
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          track("view_pricing", { page_type: pageType(location.pathname) }, { once: `pricing:${location.pathname}` });
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
