# Conversion tracking

All tracking is **off until the owner adds IDs** (see `.env.example`) and **off for each visitor until they consent** in the cookie banner. Without IDs the site loads no third-party scripts at all and shows no cookie banner.

## How it works

1. `src/lib/consent.ts` — an inline script sets Google Consent Mode v2 defaults to *denied* before any tag can load.
2. The visitor chooses in the banner (Accept all / Reject all / Customize). The choice is stored in `localStorage` and in the `dkol_consent` cookie (`a` = analytics, `m` = marketing, `0` = none) for 1 year. "Cookie settings" in the footer reopens it.
3. `src/components/analytics/Analytics.tsx` loads only what was allowed:
   - analytics consent → GA4 (or GTM) and Microsoft Clarity;
   - marketing consent → Google Ads and Meta Pixel.
4. `src/lib/analytics.ts` → `track(event, params)` sends events to GTM's `dataLayer` (if GTM is used) or to `gtag` (if GA4 is used directly). Only allow-listed parameters are sent — never name, email, phone or message text.

## Events

| Event | When | Main parameters |
|---|---|---|
| `page_view` | every route change | `page_type`, `page_path`, `variant` (A/B) |
| `click_get_quote` | "Get a free quote" buttons | `location` (hero, header, mobile_menu, pricing, faq, cta_banner, service, province…), `service_type` |
| `book_consultation` | main button on ad landing pages | `location` (`lp_a` / `lp_b` / `lp_c`), `service_type` |
| `click_email` | any `mailto:` link | `location` |
| `click_phone` | any `tel:` link (only if a phone is configured) | `location` |
| `form_start` | first focus in a form | `form_id` |
| `form_error` | client validation or server error | `form_id`, `error_code` |
| `generate_lead` | **only after the server confirmed delivery** (`ok: true`) | `form_id`, `service_type`, `selected_province`, `transaction_id` (= lead ID) |
| `quote_calculator_start` / `quote_calculator_complete` | project calculator | — |
| `view_service` | service details dialog opened | `service_type` |
| `view_portfolio` | portfolio project opened | `project` |
| `view_pricing` | pricing section scrolled into view | — |
| `language_change` | language switcher | `from_language`, `to_language` |
| `scroll_50`, `scroll_90` | scroll depth | `page_type` |

With marketing consent, `generate_lead` also fires the Google Ads conversion (`send_to = AW-ID/label`, with `transaction_id` for deduplication) and Meta `Lead`.

## Lead ID and lead email

Every delivered lead gets an ID like `DKOL-20261213-4F7K2Q`. The email to the owner contains: lead ID, status "New", date, contact data, service, province, language, form ID, page, A/B variant, CASL marketing consent record and the marketing source (UTM, click IDs, keyword, landing page, first/last touch). Identical submissions within 10 minutes are not sent twice.

## Attribution (UTM and click IDs)

On landing, `src/lib/attribution.ts` reads `utm_*`, `gclid`, `gbraid`, `wbraid`, `msclkid`, `fbclid`, ValueTrack (`campaignid`, `adgroupid`, `keyword`, `matchtype`, `device`, `network`, `creative`, `loc_*`) and `vt_*` parameters.

- Without marketing consent: only kept for the current tab session, click IDs are removed, and nothing persists.
- With marketing consent: first and last touch are stored for 90 days (`dkol_attr`).

## What the owner must set up

See `GOOGLE-ANALYTICS-SETUP.md` and `GOOGLE-ADS-SETUP.md`. In GA4, mark `generate_lead` as a key event. In Google Ads, create a "Submit lead form" conversion and put its ID and label in the environment variables.
