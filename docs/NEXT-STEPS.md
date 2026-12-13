# Next steps for the owner

Everything below needs the owner's own accounts or decisions. Nothing was published, purchased or enabled on the owner's behalf.

## 1. Make the contact forms deliver (highest priority)

In Vercel → Settings → Environment Variables (Production), set either Resend or Gmail SMTP:

```
CONTACT_TO_EMAIL=dkoldigital@gmail.com
CONTACT_FROM_EMAIL=dkoldigital@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=dkoldigital@gmail.com
SMTP_PASS=<a new Gmail app password>
```

Redeploy and send a test request. Until then every form honestly shows "not sent".

## 2. Search engines

- Google Search Console → verify (`GOOGLE_SITE_VERIFICATION`) → submit `https://www.dkol.ca/sitemap.xml`.
- Bing Webmaster Tools → import from Search Console.

## 3. Analytics (optional)

`NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_GTM_ID`; optionally `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. See `GOOGLE-ANALYTICS-SETUP.md`. The cookie banner appears automatically once any ID is set.

## 4. Google Ads (optional, owner's budget)

Create the conversion, set `NEXT_PUBLIC_GOOGLE_ADS_ID` and `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`, import `marketing/*.csv` in Google Ads Editor, set budgets, enable one campaign. See `GOOGLE-ADS-SETUP.md`.

## 5. Google Business Profile

See `GOOGLE-BUSINESS-PROFILE.md`. Verification can only be done by the owner.

## 6. Content to confirm

- Legal pages are marked as drafts: review privacy policy, terms, cookie policy and accessibility statement (with a lawyer if needed), then remove the draft notice.
- French texts: have a fluent French speaker review `messages/fr.json` and the French pages.
- Prices, timelines, guarantees: the site shows none. If you want to publish any, confirm them first.
- Real case studies and reviews: add only real, approved ones.

## 7. Web filters

FortiGuard and similar filters may block new domains for a while. Submit dkol.ca for re-categorisation (fortiguard.com → Web Filter Lookup → "Information Technology").

## 8. Technical improvements (optional)

- Home page HTML is about 520 KB because of the inline design mockups; they could be turned into optimised images to reduce it.
- Publish more city pages only with genuinely unique content (`CANADA-LOCATIONS.md`).
