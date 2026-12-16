/**
 * Third-party marketing / analytics IDs. All optional: an empty or malformed
 * value keeps that integration completely off (no script, no CSP entry).
 * Set them in Vercel → Settings → Environment Variables (see .env.example).
 */
const pick = (v: string | undefined, re: RegExp) => {
  const s = (v ?? "").trim();
  return re.test(s) ? s : "";
};

export const integrations = {
  /** Google Tag Manager container, e.g. GTM-ABC1234. When set, GTM manages GA4/Ads tags. */
  gtmId: pick(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]{4,12}$/),
  /** GA4 measurement ID, e.g. G-ABC123XYZ9. Used only when GTM is not set. */
  gaId: pick(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]{4,16}$/),
  /** Google Ads tag, e.g. AW-123456789. */
  adsId: pick(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-\d{6,14}$/),
  /** Google Ads conversion label for the "lead" conversion action. */
  adsLeadLabel: pick(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL, /^[A-Za-z0-9_-]{6,40}$/),
  metaPixelId: pick(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{8,20}$/),
  clarityId: pick(process.env.NEXT_PUBLIC_CLARITY_ID, /^[a-z0-9]{6,16}$/),
} as const;

export const hasGoogleTags = Boolean(integrations.gtmId || integrations.gaId || integrations.adsId);
export const hasAnyTracking = Boolean(hasGoogleTags || integrations.metaPixelId || integrations.clarityId);

/** Search engine ownership verification (meta tags). */
export const verification = {
  google: (process.env.GOOGLE_SITE_VERIFICATION ?? "").trim(),
  bing: (process.env.BING_SITE_VERIFICATION || "3EF9D63565A641310689F8E243D609E1").trim(),
};
