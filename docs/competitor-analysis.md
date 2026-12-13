# Competitor analysis — public signals

Date: 2026-12-13. Source: the public HTML of one page per site, fetched once with a scraper
(no logged-in areas, no ad accounts). Only what is visible in that HTML is recorded here.
Advertising budgets, bids, keyword lists and conversion rates are not public and are not guessed.

Pages checked:

| Site | URL |
|---|---|
| M.Stark Marketing | https://mstarkmarketing.com/web-design-winnipeg/ |
| Fresh Traffic Group | https://freshtrafficgroup.com/web-design/ |
| Unbounce | https://unbounce.com/ |

## Summary table

| Signal | M.Stark | Fresh Traffic | Unbounce | D.K.O.L (after this work) |
|---|---|---|---|---|
| Platform | WordPress + Yoast, Site Kit | WordPress + Yoast, Elementor | WordPress + Yoast | Next.js (Metadata API) |
| Title contains city / offer | Yes — "Web Design Winnipeg \| Custom Websites from $999" | No — "Website Design - Fresh Traffic Group" | Product, not geo | Yes — geo pages per province + Winnipeg |
| Meta description | Yes | Yes | Yes | Yes, unique per page |
| Canonical | Yes | Yes | Yes | Yes, clean URL without query |
| hreflang | No | No | No | Yes (en-CA, fr-CA, ru, he, x-default) |
| Schema.org JSON-LD | Rich: Service, OfferCatalog, City, AdministrativeArea, Country, FAQPage, BreadcrumbList, Organization… | None found | Organization, SoftwareApplication, Review, AggregateRating… | Organization, WebSite, WebPage, Service, OfferCatalog, BreadcrumbList, FAQPage (only with visible FAQ), Article, AdministrativeArea, City, Country |
| Google Ads tag (AW-) | Found | Not found in HTML | Not found | Ready, enabled by env + consent |
| GTM | Not found | Not found | Found | Ready, enabled by env + consent |
| `generate_lead` event | Found | Not found | Not found | Fires only after the server confirms the lead |
| Consent Mode | Found (Cookiebot) | Not found | Not found | Consent Mode v2, own banner, default denied |
| Meta Pixel | Found | Not found | Not found | Ready, only after marketing consent |
| Microsoft Clarity / Hotjar | No / No | No / No | Yes / Yes | Clarity ready, only after analytics consent |
| Lead form | Contact Form 7 | Gravity Forms (free appraisal) | HubSpot | Own form, server validation, rate limit, honeypot |
| Phone links | 6 | 1 | 0 | Shown only when a phone is configured |
| Prices shown | Yes, from $999 and packages | No | Plans | No (owner has not confirmed prices) |
| Testimonials | Yes | — | Reviews + rating | None until real reviews exist |
| Main offer / CTA | "Book a free consultation", "Get a website quote" | "Free, no-strings appraisal" | "Start my free trial", "Request a demo", A/B testing | "Get a Free Quote", "Request My Free Review" |
| Words on page | ~3 800 | ~620 | ~1 200 | Varies, original text per page |

Ad-link parameters (`utm_*`, `vt_*`) in the links the owner shared show that M.Stark and Fresh Traffic run
Google Search ads. We support the same parameters for our own campaigns; we never reuse their IDs.

## What D.K.O.L adopts (functional equivalents, not copies)

1. **Dedicated geo landing pages** (M.Stark): one page per province/territory with original content,
   plus a Winnipeg page (home city). No fake offices; remote service is stated honestly.
2. **Service + area structured data** (M.Stark): `Service` with `areaServed` as `AdministrativeArea`/`City`/`Country`,
   `OfferCatalog` of real services, `BreadcrumbList`.
3. **Lead tracking that counts real leads** (M.Stark): `generate_lead` after server success, Consent Mode v2.
4. **Free review offer** (Fresh Traffic): `/en/free-website-audit` — a request form, no fake automated results.
5. **Conversion-focused ad landing pages + A/B headlines** (Unbounce): `/en/lp/*`, noindex, one CTA, short form.
6. **Ad parameter capture** (both agencies): `utm_*`, `gclid`/`gbraid`/`wbraid`, `vt_*`, stored only with consent.

## What D.K.O.L deliberately does not copy

- Prices ("from $999") — prices are not confirmed by the owner (`src/config/pricing.ts` is ready for them).
- Reviews, ratings, client logos, case studies — none exist yet; adding them would be fabrication.
- Any competitor IDs, text, images or contact data.
- Doorway pages (city × service × language multiplication).

## Not checked

robots.txt and sitemap.xml of competitors, other pages of their sites, page speed in the field.
