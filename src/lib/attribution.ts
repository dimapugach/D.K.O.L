/**
 * Captures advertising parameters from the landing URL (utm_*, click IDs,
 * Google Ads ValueTrack and "vt_*" parameters). Values are validated and
 * length-limited. Click IDs are only persisted after marketing consent and
 * expire after 90 days. Nothing here is sent to analytics tools.
 */
import { readConsent } from "./consent";
import { ATTR_KEYS, type AttrKey } from "./attribution-keys";

export { ATTR_KEYS };


/** Keys that identify a click/person and need marketing consent to be stored. */
export const CLICK_ID_KEYS: readonly AttrKey[] = ["gclid", "gbraid", "wbraid", "msclkid", "fbclid"];

export type Touch = Partial<Record<AttrKey, string>> & { landing_page: string; referrer?: string; at: number };
export type Attribution = { first?: Touch; last?: Touch };

const STORE_KEY = "dkol_attr";
const TTL_MS = 90 * 864e5;
const VALUE_RE = /^[\p{L}\p{N} _.,:;+\-|/{}()[\]~@%'&!?=]{1,150}$/u;

let sessionTouch: Touch | null = null;

export function cleanValue(v: string | null | undefined): string | undefined {
  if (!v) return undefined;
  const s = v.trim().slice(0, 150);
  return VALUE_RE.test(s) ? s : undefined;
}

function touchFromLocation(): Touch | null {
  const params = new URLSearchParams(location.search);
  const t: Touch = { landing_page: location.pathname.slice(0, 200), at: Date.now() };
  let found = false;
  for (const k of ATTR_KEYS) {
    const v = cleanValue(params.get(k));
    if (v) {
      t[k] = v;
      found = true;
    }
  }
  let ref = "";
  try {
    ref = document.referrer ? new URL(document.referrer).host : "";
  } catch {}
  if (ref && ref !== location.host) {
    t.referrer = ref.slice(0, 100);
    found = true;
  }
  return found ? t : null;
}

function strip(t: Touch, marketing: boolean): Touch {
  if (marketing) return t;
  const copy = { ...t };
  for (const k of CLICK_ID_KEYS) delete copy[k];
  return copy;
}

function load(): Attribution {
  try {
    const a = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") as Attribution & { exp?: number };
    if (a.exp && a.exp < Date.now()) {
      localStorage.removeItem(STORE_KEY);
      return {};
    }
    return { first: a.first, last: a.last };
  } catch {
    return {};
  }
}

/** Call once per page load (client). */
export function captureAttribution() {
  try {
    if (!sessionStorage.getItem("dkol_landing")) sessionStorage.setItem("dkol_landing", location.pathname.slice(0, 200));
  } catch {}
  const t = touchFromLocation();
  if (t) sessionTouch = t;
  persistAttribution();
}

/** Persist the session touch once marketing consent exists. */
export function persistAttribution() {
  const c = readConsent();
  if (!c?.marketing || !sessionTouch) return;
  const a = load();
  const next = { first: a.first ?? sessionTouch, last: sessionTouch, exp: Date.now() + TTL_MS };
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
  } catch {}
}

/** Attribution to attach to a lead. Without marketing consent: no click IDs, no storage. */
export function currentAttribution(): Attribution {
  const marketing = Boolean(readConsent()?.marketing);
  const stored = marketing ? load() : {};
  let landing = "";
  try {
    landing = sessionStorage.getItem("dkol_landing") ?? "";
  } catch {}
  const last = sessionTouch ?? stored.last ?? (landing ? { landing_page: landing, at: Date.now() } : undefined);
  const first = stored.first ?? sessionTouch ?? undefined;
  return {
    first: first ? strip(first, marketing) : undefined,
    last: last ? strip(last, marketing) : undefined,
  };
}
