# SEO audit — before (2026-12-13)

Scope: the code in this repository at commit `8b1a144`, built locally (`next build && next start`),
plus one external fetch of the live https://www.dkol.ca/en.

## Architecture

- Next.js 16 App Router, React 19, TypeScript, Tailwind 4, next-intl 4.
- All pages are statically generated (SSG) and fully server-rendered: content is in the HTML without JavaScript.
- Locales: `en` (default), `ru`, `he` (RTL). URL prefix always present (`/en`, `/ru`, `/he`); `/` redirects to the remembered or default locale.
- 12 indexable URLs: 3 home pages + 9 legal pages (privacy, terms, accessibility × 3).

## Findings

| # | Area | Finding | Severity |
|---|---|---|---|
| 1 | Canonical / OG / sitemap | On the live site canonical, `og:url`, `og:image` and sitemap pointed to `http://localhost:3000` because `NEXT_PUBLIC_SITE_URL` was not set on Vercel. **Fixed on 2026-12-13** (default is now `https://www.dkol.ca`). | Critical (fixed) |
| 2 | Coverage | One landing page per language. No service pages, no geo pages (Canada / provinces / cities), no industry pages, no blog. Almost every commercial query in the keyword map has no matching URL. | High |
| 3 | Geo targeting | No mention of Canada in titles/descriptions; `hreflang="en"` instead of `en-CA`; no French version for Quebec. | High |
| 4 | Analytics | No GA4, GTM, Google Ads tag, Consent Mode, cookie banner. Leads cannot be attributed to campaigns. | High |
| 5 | Lead attribution | Form does not capture `utm_*`, `gclid` or landing page. | High |
| 6 | Search engines | No Google Search Console / Bing verification support. | Medium |
| 7 | Legal page meta | Descriptions of legal pages are very short (36–85 characters). | Low |
| 8 | Page weight | Home HTML ≈ 510–520 KB (inline RSC payload of the design mockups). Lighthouse is still ≥ 90, but the payload can be trimmed. | Low |
| 9 | Images | `og.png` is 329 KB. | Low |
| 10 | Breadcrumbs | No BreadcrumbList (only needed once sub-pages exist). | Low |
| 11 | Lead delivery | Form delivery depends on SMTP/Resend env vars that are not yet set on Vercel; the form honestly reports "not sent". | High (owner action) |

## What was already good

- Unique title/description per locale on the home page; single H1 per page; canonical; hreflang + x-default between en/ru/he.
- Organization, WebSite, WebPage, Service × 6 and FAQPage (matching the visible FAQ) JSON-LD.
- sitemap.xml with alternates, robots.txt (API disallowed), 404 page.
- All images have alt text; CLS 0; Lighthouse mobile 90–95 performance, 100 accessibility/best practices/SEO; desktop 99–100.
- Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy); server-side validation, honeypot, rate limit on the form.
- Keyboard navigation, reduced motion, RTL for Hebrew.
