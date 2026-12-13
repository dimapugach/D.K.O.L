# SEO checklist

## Every deploy

- [ ] `npm run typecheck && npm run lint && npm run check:messages && npm run ads:check`
- [ ] `npm run build && npm run start`, then `npm run seo:audit` → 0 errors
- [ ] New page? One H1, unique title (≤ 65) and description (70–160), canonical, breadcrumbs, JSON-LD only for visible content
- [ ] New SEO page added to `src/lib/sitemap-data.ts` and, if it has a French twin, to `enFrPairs` in `src/lib/routes.ts`

## Content rules

- [ ] No invented reviews, clients, awards, statistics, prices, deadlines or guarantees
- [ ] Portfolio items described as design concepts
- [ ] No page that only swaps a city name (doorway page)
- [ ] Legal statements = general information + official source
- [ ] No hidden text, keyword stuffing, paid links or link schemes

## Once (owner)

- [ ] `NEXT_PUBLIC_SITE_URL=https://www.dkol.ca` in Vercel (default already matches)
- [ ] `www` is the primary domain in Vercel; `dkol.ca` redirects to `www`
- [ ] Search Console: verify, submit `/sitemap.xml`, check Page indexing after 1–2 weeks
- [ ] Bing Webmaster Tools: import from Search Console
- [ ] Google Business Profile created and verified
- [ ] GA4 key event `generate_lead`
- [ ] FortiGuard / other web filters: request re-categorisation of dkol.ca as "Information Technology"

## Monthly

- [ ] Search Console: queries, pages, Core Web Vitals, indexing errors
- [ ] One new article from `CONTENT-PLAN.md`
- [ ] Update `contentUpdated` in `src/lib/sitemap-data.ts` when content changes
