#!/usr/bin/env node
/**
 * Generates Google Ads Editor-ready CSV drafts in marketing/ and validates them.
 *
 *   npm run ads:build   → writes marketing/google-ads-*.csv
 *   npm run ads:check   → validation only (exit 1 on any violation)
 *
 * Limits checked: headline ≤ 30, description ≤ 90, path ≤ 15, sitelink text ≤ 25,
 * sitelink description ≤ 35, callout ≤ 25, structured snippet value ≤ 25.
 * Also checks for claims the owner has not confirmed (prices, guarantees,
 * deadlines, "best/#1", reviews).
 *
 * Every campaign is created PAUSED with no budget. Nothing here spends money:
 * the owner sets budgets and enables campaigns in their own Google Ads account.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const SITE = "https://www.dkol.ca";
const TRACKING =
  "{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}&campaignid={campaignid}&adgroupid={adgroupid}&keyword={keyword}&matchtype={matchtype}&device={device}&network={network}&creative={creative}";

const common = [
  "Free Quote, No Obligation",
  "Custom Design, No Templates",
  "Mobile-First, Fast Websites",
  "Based in Winnipeg, Manitoba",
  "Working Across Canada",
  "Written Scope Before We Start",
  "Free Website Review",
];

const campaigns = [
  {
    name: "Search | Web Design | Canada | EN",
    language: "en",
    locations: "Canada",
    adGroups: [
      {
        name: "Web Design",
        url: `${SITE}/en/lp/web-design-canada`,
        path: ["web-design", "canada"],
        keywords: ["web design canada", "website design canada", "web design company", "web designer for small business", "custom website design", "website designer canada"],
        headlines: ["Web Design for Canada", "Custom Website Design", "Websites That Bring Enquiries", "Web Design Studio in Canada", "Plan, Design, Build, Launch", "Bilingual EN/FR Websites"],
        descriptions: [
          "Custom websites planned around your customers. Mobile-first, fast and SEO-ready.",
          "Tell us about your project and get an individual estimate. No obligation.",
          "Based in Winnipeg, working with businesses across Canada by video and email.",
          "Design previews by link, written scope and support after launch.",
        ],
      },
      {
        name: "Website Development",
        url: `${SITE}/en/lp/website-development`,
        path: ["website", "development"],
        keywords: ["website development canada", "website developer", "web development company canada", "build a business website", "website development services"],
        headlines: ["Website Development Canada", "Fast, Secure Websites", "Modern Web Development", "Forms That Actually Work", "SEO-Ready Code", "Analytics With Consent"],
        descriptions: [
          "Fast, secure websites built with modern technology. Request an individual estimate.",
          "Responsive pages, working forms, structured data and analytics with cookie consent.",
          "One team for design and development. Clear communication and regular previews.",
          "Tested on phones, tablets and desktops before launch. Support available after.",
        ],
      },
      {
        name: "Small Business Website",
        url: `${SITE}/en/lp/small-business-website`,
        path: ["small", "business"],
        keywords: ["small business website", "website for small business canada", "business website design", "small business web design"],
        headlines: ["Small Business Websites", "A Website That Works for You", "Get Your Business Online", "Clear, Credible Websites", "Help Preparing Your Content", "Step-by-Step Process"],
        descriptions: [
          "Clear pages, a fast mobile experience and an easy way for customers to reach you.",
          "We guide you through structure, content, design and launch, step by step.",
          "Privacy policy, consent banner and Google Business Profile guidance included.",
          "Get an individual estimate after a short conversation. No obligation.",
        ],
      },
      {
        name: "Website Redesign",
        url: `${SITE}/en/lp/website-redesign`,
        path: ["website", "redesign"],
        keywords: ["website redesign", "website redesign services", "redesign my website", "modernize website", "update old website"],
        headlines: ["Website Redesign Services", "Is Your Website Outdated?", "Modern Redesign, Same SEO", "Faster, Mobile-First Rebuild", "Keep What Already Works", "Redirects Done Properly"],
        descriptions: [
          "A modern design, faster pages and a clearer structure, keeping what already works.",
          "We review your current site first. Start with a free, no-obligation website review.",
          "Old URLs redirected to new pages so you do not lose your search visibility.",
          "No downtime: we build the new version separately and switch when you approve.",
        ],
      },
    ],
  },
  {
    name: "Search | Landing Pages | Canada | EN",
    language: "en",
    locations: "Canada",
    adGroups: [
      {
        name: "Landing Page Design",
        url: `${SITE}/en/lp/landing-page-design`,
        path: ["landing", "pages"],
        keywords: ["landing page design", "landing page designer", "landing page for google ads", "high converting landing page", "landing page services canada"],
        headlines: ["Landing Page Design", "Landing Pages for Your Ads", "Turn Ad Clicks Into Leads", "One Offer, One Clear Action", "Conversion Tracking Ready", "A/B Headline Variants"],
        descriptions: [
          "A dedicated landing page that matches your ad. Short form, fast loading, tracking.",
          "GA4 and Google Ads conversion tracking with consent, UTM data in every lead.",
          "Planned, designed and built around a single offer. Request an individual estimate.",
          "Stop sending ad traffic to your home page. Tell us about your next campaign.",
        ],
      },
    ],
  },
  {
    name: "Search | E-commerce | Canada | EN",
    language: "en",
    locations: "Canada",
    adGroups: [
      {
        name: "Online Store",
        url: `${SITE}/en/lp/ecommerce-website`,
        path: ["online", "store"],
        keywords: ["ecommerce website development", "online store design", "ecommerce web design canada", "build an online store", "ecommerce developer canada"],
        headlines: ["Online Store Development", "E-Commerce Websites Canada", "Easy to Browse and Buy", "Cart, Checkout, Payments", "Provincial Tax Planning", "French Product Pages"],
        descriptions: [
          "Product catalog, filters, cart and checkout with online payments, built mobile-first.",
          "We plan products, payments, provincial sales taxes and shipping with you.",
          "Admin area to manage products and orders. Support available after launch.",
          "Ready to sell online in Canada? Request an individual estimate. No obligation.",
        ],
      },
    ],
  },
  {
    name: "Search | Winnipeg | Local | EN",
    language: "en",
    locations: "Winnipeg, Manitoba, Canada (radius set by owner)",
    adGroups: [
      {
        name: "Web Design Winnipeg",
        url: `${SITE}/en/lp/winnipeg-web-design`,
        path: ["winnipeg", "web-design"],
        keywords: ["web design winnipeg", "winnipeg web designer", "website design winnipeg", "web development winnipeg", "winnipeg website company"],
        headlines: ["Web Design in Winnipeg", "Winnipeg Web Design Studio", "Local Team, Central Time", "Websites for Winnipeg", "Custom Websites in Winnipeg", "English, French and More"],
        descriptions: [
          "D.K.O.L is based in Winnipeg. Custom websites, landing pages and online stores.",
          "Same city, same time zone. Tell us about your project and get an estimate.",
          "Mobile-first, fast and SEO-ready websites designed around your customers.",
          "Written scope before work starts and support after launch. No obligation.",
        ],
      },
    ],
  },
  {
    name: "Search | Bilingual | QC-NB | EN-FR",
    language: "en;fr",
    locations: "Quebec; New Brunswick",
    adGroups: [
      {
        name: "Bilingual Website EN",
        url: `${SITE}/en/lp/bilingual-website`,
        path: ["bilingual", "websites"],
        keywords: ["bilingual website", "french english website", "bilingual website design", "website in french and english", "quebec website design"],
        headlines: ["Bilingual EN/FR Websites", "French Versions Done Right", "Separate URLs per Language", "Serving Quebec Customers?", "hreflang fr-CA and en-CA", "Translated Forms and Emails"],
        descriptions: [
          "Complete French and English versions, not a translate button. Separate URLs.",
          "Language switcher that keeps visitors on the same page. hreflang set correctly.",
          "Cookie consent built with Quebec's Law 25 in mind. Request an estimate.",
          "Serving customers in Quebec? Your website needs French. Let's talk.",
        ],
      },
      {
        name: "Site bilingue FR",
        url: `${SITE}/fr/conception-site-web/quebec`,
        path: ["site-web", "quebec"],
        keywords: ["conception site web quebec", "création site web", "site web bilingue", "concepteur site web", "site internet entreprise"],
        headlines: ["Conception de sites Web", "Sites bilingues FR/EN", "Version française complète", "Soumission gratuite", "Pensé pour le mobile", "Consentement Loi 25"],
        descriptions: [
          "Sites Web sur mesure avec une version française complète et des adresses distinctes.",
          "Bannière de consentement aux témoins pensée pour la Loi 25. Formulaires minimaux.",
          "Studio établi à Winnipeg, travail à distance. Demandez une soumission gratuite.",
          "Design sur mesure, chargement rapide et structure prête pour le référencement.",
        ],
      },
    ],
  },
];

const negatives = [
  "free website", "free template", "templates", "theme", "wordpress theme", "jobs", "job", "career", "careers", "salary", "internship",
  "course", "courses", "tutorial", "how to", "diy", "learn", "school", "certificate", "degree", "freelance jobs", "remote jobs", "resume", "portfolio examples",
];

const sitelinks = [
  { text: "Free Website Review", d1: "Send us your website address", d2: "We reply by email", url: `${SITE}/en/free-website-audit` },
  { text: "Services", d1: "Design, development, SEO", d2: "Stores, landing pages", url: `${SITE}/en/services` },
  { text: "Web Design Winnipeg", d1: "Based in Winnipeg, MB", d2: "Same time zone", url: `${SITE}/en/web-design/manitoba/winnipeg` },
  { text: "Bilingual Websites", d1: "English and French versions", d2: "Separate URLs, hreflang", url: `${SITE}/en/services/multilingual-websites` },
  { text: "Design Concepts", d1: "Demo projects by our team", d2: "Not client projects", url: `${SITE}/en#portfolio` },
  { text: "How We Work", d1: "From idea to launch", d2: "Clear steps, written scope", url: `${SITE}/en#process` },
];
const callouts = ["Free Quote", "No Obligation", "Custom Design", "Mobile-First", "Bilingual EN/FR", "Support After Launch", "Based in Winnipeg"];
const snippets = { header: "Services", values: ["Web Design", "Landing Pages", "Online Stores", "Website Redesign", "SEO Optimization", "Website Maintenance"] };

// ---------- validation ----------
const problems = [];
const forbidden = /\$|\bprice[sd]?\b|\bguarantee|\bbest\b|#1|\bnumber one\b|\b\d+\s*(day|days|hour|hours|week|weeks)\b|\breviews\b|\b(customer|client|google) review|\brated\b|\bstars?\b|\baward/i;
function check(kind, text, max, where) {
  if ([...text].length > max) problems.push(`${where}: ${kind} "${text}" is ${[...text].length} > ${max}`);
  if (forbidden.test(text)) problems.push(`${where}: ${kind} "${text}" contains an unconfirmed claim`);
}
for (const c of campaigns) {
  for (const g of c.adGroups) {
    const where = `${c.name} / ${g.name}`;
    const hs = [...g.headlines, ...(c.language.startsWith("en") && !g.name.endsWith("FR") ? common : [])];
    if (hs.length < 3 || hs.length > 15) problems.push(`${where}: ${hs.length} headlines (need 3–15)`);
    if (g.descriptions.length < 2 || g.descriptions.length > 4) problems.push(`${where}: ${g.descriptions.length} descriptions (need 2–4)`);
    if (new Set(hs).size !== hs.length) problems.push(`${where}: duplicate headlines`);
    hs.forEach((h) => check("headline", h, 30, where));
    g.descriptions.forEach((d) => check("description", d, 90, where));
    g.path.forEach((p) => check("path", p, 15, where));
    if (!g.url.startsWith(SITE)) problems.push(`${where}: final URL not on ${SITE}`);
    g.keywords.forEach((k) => check("keyword", k, 80, where));
  }
}
sitelinks.forEach((s) => {
  check("sitelink text", s.text, 25, "Sitelinks");
  check("sitelink description", s.d1, 35, "Sitelinks");
  check("sitelink description", s.d2, 35, "Sitelinks");
});
callouts.forEach((c) => check("callout", c, 25, "Callouts"));
snippets.values.forEach((v) => check("snippet value", v, 25, "Structured snippet"));

const checkOnly = process.argv.includes("--check");
if (problems.length) {
  console.error(`Google Ads draft: ${problems.length} problem(s):\n  ` + problems.join("\n  "));
  process.exit(1);
}

// ---------- CSV output ----------
const csv = (rows) => rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n") + "\n";
if (!checkOnly) {
  mkdirSync("marketing", { recursive: true });
  writeFileSync(
    "marketing/google-ads-campaigns.csv",
    csv([
      ["Campaign", "Campaign Type", "Networks", "Languages", "Locations", "Budget", "Bid Strategy Type", "Campaign Status", "Tracking template", "Notes"],
      ...campaigns.map((c) => [c.name, "Search", "Google search", c.language, c.locations, "", "", "Paused", TRACKING, "Budget and bid strategy to be set by the owner. Location option: Presence (people in or regularly in the location)."]),
    ]),
  );
  writeFileSync(
    "marketing/google-ads-ad-groups.csv",
    csv([["Campaign", "Ad Group", "Default max. CPC", "Ad Group Status"], ...campaigns.flatMap((c) => c.adGroups.map((g) => [c.name, g.name, "", "Paused"]))]),
  );
  writeFileSync(
    "marketing/google-ads-keywords.csv",
    csv([
      ["Campaign", "Ad Group", "Keyword", "Criterion Type", "Status"],
      ...campaigns.flatMap((c) => c.adGroups.flatMap((g) => g.keywords.flatMap((k) => [[c.name, g.name, k, "Phrase", "Paused"], [c.name, g.name, k, "Exact", "Paused"]]))),
    ]),
  );
  writeFileSync(
    "marketing/google-ads-negative-keywords.csv",
    csv([["Shared set", "Keyword", "Criterion Type"], ...negatives.map((n) => ["D.K.O.L negatives", n, "Phrase"])]),
  );
  const maxH = 15;
  writeFileSync(
    "marketing/google-ads-responsive-search-ads.csv",
    csv([
      ["Campaign", "Ad Group", ...Array.from({ length: maxH }, (_, i) => `Headline ${i + 1}`), ...Array.from({ length: 4 }, (_, i) => `Description ${i + 1}`), "Path 1", "Path 2", "Final URL", "Status"],
      ...campaigns.flatMap((c) =>
        c.adGroups.map((g) => {
          const hs = [...g.headlines, ...(c.language.startsWith("en") && !g.name.endsWith("FR") ? common : [])];
          return [c.name, g.name, ...Array.from({ length: maxH }, (_, i) => hs[i] ?? ""), ...Array.from({ length: 4 }, (_, i) => g.descriptions[i] ?? ""), g.path[0], g.path[1], g.url, "Paused"];
        }),
      ),
    ]),
  );
  writeFileSync(
    "marketing/google-ads-assets.csv",
    csv([
      ["Asset type", "Text", "Description line 1", "Description line 2", "Final URL"],
      ...sitelinks.map((s) => ["Sitelink", s.text, s.d1, s.d2, s.url]),
      ...callouts.map((c) => ["Callout", c, "", "", ""]),
      ["Structured snippet", `${snippets.header}: ${snippets.values.join("; ")}`, "", "", ""],
    ]),
  );
}
const n = campaigns.reduce((a, c) => a + c.adGroups.length, 0);
console.log(`Google Ads draft OK: ${campaigns.length} campaigns, ${n} ad groups, all limits respected${checkOnly ? "" : " — CSVs written to marketing/"}.`);
