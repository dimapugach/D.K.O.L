# Google Ads setup

**Nothing has been published and no money has been spent.** The files in `marketing/` are drafts. All campaigns and ad groups are set to *Paused* with no budget. The owner decides budgets and enables campaigns in their own account.

## Files

| File | Content |
|---|---|
| `marketing/google-ads-campaigns.csv` | 5 Search campaigns, languages, locations, tracking template |
| `marketing/google-ads-ad-groups.csv` | 9 ad groups |
| `marketing/google-ads-keywords.csv` | phrase + exact match keywords |
| `marketing/google-ads-negative-keywords.csv` | shared negative list (jobs, templates, courses, DIY…) |
| `marketing/google-ads-responsive-search-ads.csv` | RSA: up to 15 headlines and 4 descriptions per ad group |
| `marketing/google-ads-assets.csv` | sitelinks, callouts, structured snippet |

Regenerate and validate with `npm run ads:build` (or check only: `npm run ads:check`). The script fails if a headline is over 30 characters, a description over 90, a path over 15, a sitelink over 25/35, a callout over 25 — or if any text contains claims the owner has not confirmed (prices, "$", guarantees, "best", "#1", fixed deadlines, reviews, ratings, awards).

## Landing pages

Each ad group points to a page under `/en/lp/...` (or the French Quebec page). Landing pages:

- are **noindex** and not in the sitemap (ad traffic only);
- have 2–3 headline variants. A visitor is assigned randomly; `?v=a|b|c` forces one. The assignment is remembered for 30 days only if the visitor allowed analytics;
- send `book_consultation` and, after a delivered request, `generate_lead` with the variant.

Compare variants in GA4: Explore → Free form → dimension `variant` (register it as a custom dimension first: Admin → Custom definitions → Event-scoped → parameter `variant`).

## Before enabling anything

1. Create the Google Ads account (billing in CAD) and link it to GA4.
2. Create a conversion: Goals → Conversions → New → Website → *Submit lead form*. Choose "Use Google tag" → copy the conversion ID (`AW-…`) and label → set `NEXT_PUBLIC_GOOGLE_ADS_ID` and `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` in Vercel. Count: *One*. Or import `generate_lead` from GA4 instead — do not use both as primary.
3. Turn on **auto-tagging** (gclid) and enable *Enhanced conversions for leads* only if the privacy policy is updated accordingly.
4. Import the CSVs with Google Ads Editor (Account → Import → From file), review everything, set budgets and bid strategy.
5. Location option: *Presence: people in or regularly in your targeted locations*.
6. Bilingual campaign: the French ad group should ideally be moved into its own French-language campaign targeting Quebec.
7. Check every final URL opens and the form works (send yourself one test lead).
8. Enable one campaign at a time and watch search terms in the first days; add irrelevant terms to the negative list.

## Tracking template

```
{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}&campaignid={campaignid}&adgroupid={adgroupid}&keyword={keyword}&matchtype={matchtype}&device={device}&network={network}&creative={creative}
```

These parameters are captured by the site and appear in every lead email (marketing source section).

## Honesty rules used in the ads

No prices, no "best/#1", no guaranteed rankings or deadlines, no reviews or ratings, no client names. "Free quote" and "free website review" are offers that exist on the site. The portfolio is described as design concepts.
