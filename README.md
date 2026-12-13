# D.K.O.L — Agency Website

The marketing website for **D.K.O.L**, a web development studio (Web Development & Digital Solutions).
A multilingual site with a one-page home, legal pages, a project calculator, Canada-wide SEO pages, ad landing pages and contact forms that send leads by email.

- **Languages:** English (default, en-CA) · Français (fr-CA) · Русский · עברית. Hebrew is fully right-to-left (RTL).
- **URLs:** `/en`, `/fr`, `/ru`, `/he`, plus `/{locale}/privacy`, `/terms`, `/accessibility`, `/cookies`, and the SEO pages listed in section 7.
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · next-intl · Lucide · React Hook Form · Zod · Resend or SMTP (Nodemailer).

---

## 1. Quick start

Requires **Node.js 20.9+** (developed on Node 22).

```bash
npm install
cp .env.example .env.local    # then fill in the values you have
npm run dev                   # http://localhost:3000  → redirects to /en
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (type-checks too) |
| `npm start` | Serve the production build on port 3000 |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | TypeScript check |
| `node scripts/generate-images.cjs` | Regenerate `public/og.png` and `src/app/apple-icon.png` (needs Playwright) |

---

## 2. Where to change things

| What | Where |
| --- | --- |
| **Phone, email, social links** | Environment variables `NEXT_PUBLIC_*` (see `.env.example`). Read in `src/config/site.ts`. An empty value hides that item. |
| **Domain** (canonical URLs, sitemap, hreflang, OG) | `NEXT_PUBLIC_SITE_URL` |
| **Prices** | `src/config/pricing.ts`. Set `price: { amount: 2500, currency: "ILS" }` on a plan and the card shows "from ₪2,500" in each language. While a price is `null`, the card shows "Request a Quote". |
| **All texts** (menu, sections, FAQ, forms, errors, SEO titles and descriptions, legal pages) | `messages/en.json`, `messages/ru.json`, `messages/he.json`. All three files have the same keys. |
| **Legal pages "last updated" date** | `src/config/legal.ts` |
| **Where leads are emailed** | `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, plus `RESEND_API_KEY` **or** the `SMTP_*` variables |
| **Colours, fonts, animations** | `src/app/globals.css` (`@theme` block) and `src/app/[locale]/layout.tsx` (fonts) |
| **Portfolio design concepts** | `src/components/mockups/` (`concepts.ts` for themes, `ConceptSite.tsx` for the mini-sites). Texts are in `portfolio.items` in the messages files. |
| **Logo** | `src/components/ui/Logo.tsx` (site), `public/logo.svg` (SVG file), `src/app/icon.svg` (favicon) |

> **Portfolio.** The six projects are clearly labelled **Design Concepts / Demo Projects** and use fictional brand names.
> When you have real client work, replace them and remove the notice (`portfolio.notice`).

---

## 3. Contact form and lead delivery

Both the contact form and the project calculator post to `POST /api/contact` (`src/app/api/contact/route.ts`).

**Server-side protection:**
- Zod validation of every field, using the same schema as the browser (`src/lib/lead-schema.ts`).
- A honeypot field and a minimum fill time of 2.5 seconds.
- A same-origin check, a 16 KB body limit and link-spam filtering.
- A rate limit of 8 requests per IP per 10 minutes. It is in-memory: for strict limits across many serverless instances, plug Upstash Redis into `src/lib/server/rate-limit.ts`.
- All user input is HTML-escaped in the email, and the visitor's email is set as `Reply-To`.

**Honest status.** The visitor only sees "Thank you, sent" after the provider has accepted the email.
If no mail transport is configured, or sending fails, the form shows a clear error with the contact email as a fallback.

### Option A: Resend (recommended)

1. Create an account at resend.com and verify your domain.
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` (e.g. `D.K.O.L <noreply@your-domain.com>`).

### Option B: SMTP

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (and `SMTP_SECURE=true` for port 465), plus `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.

If both are configured, Resend is used.

---

## 4. Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel, go to **Add New → Project** and import the repository. The framework is detected as Next.js automatically; no `vercel.json` is needed.
3. Under **Settings → Environment Variables**, add the variables from `.env.example`. At minimum set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL`, plus the mail variables.
4. Deploy. Then add your domain under **Settings → Domains**, update `NEXT_PUBLIC_SITE_URL` to match, and redeploy.
5. Submit `https://your-domain.com/sitemap.xml` in Google Search Console.

`NEXT_PUBLIC_*` values are baked in at build time, so **redeploy after changing them**.

---

## 5. Project structure

```
messages/                 en.json · ru.json · he.json — every text on the site
public/                   logo.svg · og.png (social preview)
scripts/                  generate-images.cjs (OG image + Apple icon)
src/
  proxy.ts                locale routing (Next 16 "proxy", formerly middleware) + remembered language
  app/
    [locale]/layout.tsx   <html lang dir>, fonts, metadata, header/footer
    [locale]/page.tsx     the one-page site (sections)
    [locale]/[legal]/     privacy · terms · accessibility (drafts)
    api/contact/route.ts  lead endpoint (validation, anti-spam, email)
    sitemap.ts · robots.ts · icon.svg · apple-icon.png
  config/                 site.ts (company/contact) · pricing.ts · legal.ts
  i18n/                   routing.ts · request.ts · navigation.ts
  lib/                    lead-schema.ts · seo.ts · events.ts · server/ (mailer, rate limit)
  components/
    layout/               Header, LanguageSwitcher, Footer, FloatingActions, ScrollProgress, …
    sections/             Hero, Services, WhyUs, Portfolio, Process, Pricing, Estimate, About, Faq, CtaBanner, Contact
    forms/                ContactForm, Quiz (project calculator), Field
    mockups/              ConceptSite (scalable HTML website mockups)
    ui/                   Logo, Reveal, Dialog, SectionHeading, buttons
```

---

## 6. Multilingual and RTL notes

- English is the default. The visitor's explicit language choice is stored in the `NEXT_LOCALE` cookie, so `/` opens their language next time.
- Switching language keeps the section the visitor is reading (e.g. `/en#faq` → `/ru#faq`).
- Hebrew sets `dir="rtl"`. Layout uses logical properties (`ms-`, `pe-`, `start-`, `end-`), and directional icons flip with `rtl:-scale-x-100`.
- `D.K.O.L`, phone numbers and emails are isolated as LTR (`<bdi dir="ltr">`), so they render correctly inside Hebrew text.
- Fonts: Manrope (Latin and Cyrillic) and Heebo (Hebrew), self-hosted through `next/font`.
- French (`fr`, fr-CA) covers the home and legal pages; message files must keep identical keys (`npm run check:messages`).

## 7. SEO, analytics and marketing

Each language has its own title, description, canonical URL and Open Graph locale. `hreflang` (`en-CA`, `fr-CA`, `ru`, `he`, `x-default`) is only emitted between versions that really exist (`src/lib/routes.ts`).

**Pages** (content in `src/content/*.ts`, English unless noted):

| URL | What |
|---|---|
| `/en/web-design-canada`, `/fr/conception-site-web-canada` | Canada hub (EN/FR) |
| `/en/web-design/{province}` | 13 provinces and territories |
| `/fr/conception-site-web/quebec` | Quebec in French |
| `/en/web-design/manitoba/winnipeg` | Winnipeg |
| `/en/services`, `/en/services/{slug}` | 10 services |
| `/en/industries`, `/en/industries/{slug}` | 16 industries |
| `/en/blog`, `/en/blog/{slug}` | 5 articles |
| `/en/free-website-audit` | Free website review form |
| `/en/lp/{slug}` | 9 ad landing pages, noindex, A/B variants (`?v=a|b|c`) via `src/proxy.ts` |

**Sitemaps:** `/sitemap.xml` (index) → `/sitemaps/{pages,locations,services,industries,blog}.xml` (`src/lib/sitemap-data.ts`). Ad landing pages are excluded.

**Structured data:** Organization, WebSite, WebPage, Service (+ `areaServed`), FAQPage, BreadcrumbList, BlogPosting.

**Analytics & consent:** set any of `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GOOGLE_ADS_ID` (+ `_CONVERSION_LABEL`) / `NEXT_PUBLIC_CLARITY_ID` / `NEXT_PUBLIC_META_PIXEL_ID`. With none set, no third-party script loads and no cookie banner is shown. With any set, a Consent Mode v2 banner appears and tags load only after consent; the CSP is widened only for the configured services. Events and lead attribution: `docs/CONVERSION-TRACKING.md`.

**Search engines:** `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`.

**Scripts:**

```bash
npm run seo:audit        # needs `npm run build && npm run start` running; writes reports/
npm run ads:build        # regenerates marketing/google-ads-*.csv and checks every limit
npm run ads:check
npm run check:messages   # all messages/*.json must have identical keys
```

**Docs:** `docs/` — SEO-REPORT, seo-audit-before/after, competitor-analysis, keyword-map.csv, KEYWORD-RESEARCH.csv, CANADA-LOCATIONS, CONVERSION-TRACKING, GOOGLE-ANALYTICS-SETUP, GOOGLE-ADS-SETUP, GOOGLE-BUSINESS-PROFILE, MARKETING-STRATEGY, CONTENT-PLAN, SEO-CHECKLIST, NEXT-STEPS.

## 8. Accessibility (aiming for WCAG 2.2 AA)

- Semantic landmarks, one `h1` per page and a skip link.
- Visible focus rings and native `<dialog>` modals that trap focus, close on Esc and return focus to the trigger.
- Accessible accordion and form errors linked with `aria-describedby`.
- Colour contrast is checked with Lighthouse and axe.
- `prefers-reduced-motion` disables animations.

## 9. Before going live (checklist)

- [ ] Set real contact details and `NEXT_PUBLIC_SITE_URL`.
- [ ] Configure Resend or SMTP, and send a test request from each language.
- [ ] Review the **legal drafts** (`legal.*` in the messages files) with a lawyer. For Israel, add the accessibility coordinator's details to the Accessibility Statement.
- [ ] Optionally set starting prices in `src/config/pricing.ts`.
- [ ] Replace the design concepts with real case studies when available.
