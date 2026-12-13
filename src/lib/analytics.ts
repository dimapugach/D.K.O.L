/**
 * Single entry point for site events. Sends to GTM (dataLayer) or gtag —
 * never both — and only after analytics consent. Parameters are filtered
 * through an allow-list so no personal data (name, email, phone, message)
 * can reach analytics tools.
 */
import { integrations } from "@/config/integrations";
import { readConsent } from "./consent";

export type EventName =
  | "page_view"
  | "view_service"
  | "view_portfolio"
  | "view_pricing"
  | "click_get_quote"
  | "click_phone"
  | "click_email"
  | "form_start"
  | "form_error"
  | "generate_lead"
  | "book_consultation"
  | "quote_calculator_start"
  | "quote_calculator_complete"
  | "language_change"
  | "scroll_50"
  | "scroll_90";

const ALLOWED_PARAMS = [
  "page_type", "service_type", "selected_province", "selected_city", "language",
  "campaign", "source", "medium", "landing_page", "form_id", "variant",
  "error_code", "from_language", "to_language", "location", "page_path", "transaction_id",
] as const;
export type EventParams = Partial<Record<(typeof ALLOWED_PARAMS)[number], string>>;

export const TRACK_EVENT = "dkol:track";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

const sentOnce = new Set<string>();

export function track(event: EventName, params: EventParams = {}, opts: { once?: string } = {}) {
  if (typeof window === "undefined") return;
  if (opts.once) {
    if (sentOnce.has(opts.once)) return;
    sentOnce.add(opts.once);
  }
  const clean: Record<string, string> = {};
  for (const k of ALLOWED_PARAMS) {
    const v = params[k];
    if (typeof v === "string" && v) clean[k] = v.slice(0, 100);
  }
  clean.language ??= document.documentElement.lang;

  // Local hook (no network) — used by tests and debugging.
  window.dispatchEvent(new CustomEvent(TRACK_EVENT, { detail: { event, params: clean } }));

  const consent = readConsent();
  const w = window as W;
  if (consent?.analytics) {
    if (integrations.gtmId) {
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event, ...clean });
    } else if (integrations.gaId && w.gtag) {
      w.gtag("event", event, clean);
    }
  }

  if (event === "generate_lead" && consent?.marketing) {
    // Google Ads conversion (gtag mode). In GTM mode a GTM tag listens to generate_lead.
    if (!integrations.gtmId && integrations.adsId && integrations.adsLeadLabel && w.gtag) {
      w.gtag("event", "conversion", {
        send_to: `${integrations.adsId}/${integrations.adsLeadLabel}`,
        transaction_id: clean.transaction_id,
      });
    }
    if (integrations.metaPixelId && w.fbq) w.fbq("track", "Lead");
  }
}

export function pageType(pathname: string): string {
  const p = pathname.replace(/^\/(en|fr|ru|he)/, "") || "/";
  if (p === "/") return "home";
  if (p.startsWith("/services")) return "service";
  if (p.startsWith("/industries")) return "industry";
  if (p.startsWith("/blog")) return "blog";
  if (p.startsWith("/lp/")) return "landing_page";
  if (p.startsWith("/free-website-audit")) return "audit";
  if (/^\/(web-design|conception-site-web)/.test(p)) return "location";
  if (/^\/(privacy|terms|accessibility|cookies)/.test(p)) return "legal";
  return "other";
}
