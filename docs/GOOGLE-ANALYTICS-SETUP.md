# Google Analytics 4 / Google Tag Manager setup

Nothing is connected yet. These steps need the owner's own Google accounts. No IDs are invented in the code.

## Option A — GA4 directly (simplest)

1. Go to analytics.google.com → Admin → Create → Property "D.K.O.L", time zone *Central Time (Winnipeg)*, currency *CAD*.
2. Create a **Web** data stream for `https://www.dkol.ca`. Copy the Measurement ID (`G-XXXXXXX`).
3. In Vercel → Project → Settings → Environment Variables add `NEXT_PUBLIC_GA_ID=G-XXXXXXX` (Production), then redeploy.
4. In GA4 → Admin → Events, after the first lead arrives, mark **`generate_lead`** as a key event. Optionally also `click_email`, `book_consultation`.
5. Admin → Data retention → 14 months.
6. Admin → Data collection: leave Google signals **off** unless your privacy policy is updated for it.

The site sends `page_view` itself (`send_page_view: false` is set to avoid duplicates on client navigation).

## Option B — Google Tag Manager

Use GTM if you want to manage several tags without code changes.

1. tagmanager.google.com → create container (Web) → copy `GTM-XXXXXXX`.
2. Set `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` in Vercel. **Do not also set `NEXT_PUBLIC_GA_ID`** — when GTM is set, the site pushes events to `dataLayer` and GTM sends them.
3. In GTM:
   - Tag "Google tag" with your GA4 ID, trigger *Initialization – All Pages*. Turn off "Send a page view event when this configuration loads".
   - Tag "GA4 Event" with Event Name `{{Event}}`, trigger *Custom Event* matching regex `^(page_view|generate_lead|click_get_quote|book_consultation|click_email|click_phone|form_start|form_error|view_service|view_portfolio|view_pricing|quote_calculator_start|quote_calculator_complete|language_change|scroll_50|scroll_90)$`. Add Data Layer Variables for `page_type`, `location`, `service_type`, `form_id`, `transaction_id`, `variant` and pass them as event parameters.
   - Google Ads conversion tag: trigger Custom Event `generate_lead`; Transaction ID = DLV `transaction_id`.
   - In Admin → Container settings enable **Consent overview**; Google tags respect Consent Mode automatically. For non-Google tags (Clarity, Meta) add *Additional consent checks* (`analytics_storage` / `ad_storage`).
4. Publish the container.

## Microsoft Clarity (optional)

clarity.microsoft.com → new project → copy the project ID → `NEXT_PUBLIC_CLARITY_ID`. Loaded only with analytics consent. Turn on masking of all text input in Clarity settings.

## Meta Pixel (optional)

Events Manager → Data sources → Pixel → copy the numeric ID → `NEXT_PUBLIC_META_PIXEL_ID`. Loaded only with marketing consent. Sends `PageView` and `Lead`.

## Search Console and Bing

- Google Search Console → add property `https://www.dkol.ca` (URL prefix) → method *HTML tag* → copy only the `content` value → `GOOGLE_SITE_VERIFICATION`. Redeploy, click Verify, then submit `https://www.dkol.ca/sitemap.xml`.
- Bing Webmaster Tools → import from Search Console (simplest) or use the meta tag → `BING_SITE_VERIFICATION`.

## Content-Security-Policy

`next.config.ts` adds the Google / Clarity / Meta domains to the CSP **only when the matching ID is set**, so the site remains first-party-only by default. After adding IDs, check the browser console for CSP errors once.

## Testing

GA4 → Admin → DebugView, or Tag Assistant (tagassistant.google.com). Accept cookies in the banner first — before consent nothing loads, which is correct.
