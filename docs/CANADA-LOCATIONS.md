# Canada locations

Source of truth: `src/data/canada-locations.ts` (structure) and `src/content/locations.ts` (page text).

D.K.O.L is based in **Winnipeg, Manitoba** and has no other offices. Every location page says this and describes remote work. No page claims local offices, local clients or local results.

## Published pages

| Page | URL | Language |
|---|---|---|
| Canada hub | `/en/web-design-canada` | EN |
| Canada hub | `/fr/conception-site-web-canada` | FR |
| 10 provinces + 3 territories | `/en/web-design/{province}` | EN |
| Quebec | `/fr/conception-site-web/quebec` | FR (hreflang pair with `/en/web-design/quebec`) |
| Winnipeg | `/en/web-design/manitoba/winnipeg` | EN |

Each province page has unique content based on verifiable public facts (official languages, time zones, provincial privacy and accessibility laws, general character of the economy) and practical website implications. Facts used:

- Alberta and British Columbia: own private-sector privacy laws (PIPA).
- Quebec: Charter of the French Language / Bill 96 (French on commercial websites), Law 25 (privacy).
- Ontario: AODA — WCAG 2.0 AA for public websites of organisations with 50+ employees.
- Nova Scotia: Accessibility Act, goal of an accessible province by 2030.
- New Brunswick: Canada's only officially bilingual province.
- Saskatchewan: mostly Central Standard Time all year.
- Newfoundland Time (UTC−3:30); Yukon on UTC−7 all year; Nunavut spans three time zones.
- Northwest Territories: 11 official languages; Nunavut: Inuktut, English, French.

Legal statements are phrased as general information with a pointer to the official source or an advisor.

## Cities (draft)

All other cities in the data file are `draft`: they get **no page** and are mentioned as text on their province page. This avoids thin "doorway" pages that only swap the city name.

To publish a new city page:

1. Write genuinely unique content for it in `src/content/locations.ts` (what is specific about working with businesses there — not just the city name).
2. Add it to `cityContent` in `src/app/[locale]/web-design/[province]/[city]/page.tsx`.
3. Set the city's `publicationStatus` to `"published"` and include it in the sitemap (`src/lib/sitemap-data.ts`, locations section).
4. Run `npm run build`, `npm run start`, `npm run seo:audit`.

Do not publish a city page if you cannot honestly say something specific and useful about it.

## Province names in forms

The contact form has an optional "Province or territory" field (13 codes + "Outside Canada"). It appears in the lead email and in the `generate_lead` event as `selected_province`.
