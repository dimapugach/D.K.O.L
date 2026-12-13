/**
 * Visitor consent (PIPEDA / Quebec Law 25 / Google Consent Mode v2).
 * Stored in localStorage and in a first-party cookie (so the server-side
 * proxy can respect it). Nothing optional runs before a choice is made.
 */
export type Consent = { analytics: boolean; marketing: boolean; ts: number; v: 1 };

export const CONSENT_KEY = "dkol_consent";
export const CONSENT_EVENT = "dkol:consent";
export const OPEN_CONSENT_EVENT = "dkol:open-consent";
const MAX_AGE_DAYS = 365;

export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    if (c.v !== 1 || Date.now() - c.ts > MAX_AGE_DAYS * 864e5) return null;
    return { analytics: !!c.analytics, marketing: !!c.marketing, ts: c.ts, v: 1 };
  } catch {
    return null;
  }
}

type Gtag = (...args: unknown[]) => void;

export function consentModeState(c: Pick<Consent, "analytics" | "marketing">) {
  const g = (b: boolean) => (b ? "granted" : "denied");
  return {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.marketing),
    ad_user_data: g(c.marketing),
    ad_personalization: g(c.marketing),
  };
}

export function saveConsent(analytics: boolean, marketing: boolean) {
  const c: Consent = { analytics, marketing, ts: Date.now(), v: 1 };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
  } catch {}
  const flags = `${analytics ? "a" : ""}${marketing ? "m" : ""}` || "0";
  document.cookie = `${CONSENT_KEY}=${flags}; path=/; max-age=${MAX_AGE_DAYS * 86400}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
  const w = window as unknown as { gtag?: Gtag };
  w.gtag?.("consent", "update", consentModeState(c));
  if (!marketing) {
    try {
      localStorage.removeItem("dkol_attr");
    } catch {}
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: c }));
  return c;
}

/**
 * Inline <head> script: defines dataLayer/gtag and sets Consent Mode v2
 * defaults to "denied" before any Google tag can load; re-applies a stored choice.
 */
export const consentBootstrapScript = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',false);try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.v===1&&Date.now()-c.ts<${MAX_AGE_DAYS}*864e5){var g=function(b){return b?'granted':'denied'};gtag('consent','update',{analytics_storage:g(c.analytics),ad_storage:g(c.marketing),ad_user_data:g(c.marketing),ad_personalization:g(c.marketing)});}}catch(e){}})();`;
