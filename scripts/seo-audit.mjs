#!/usr/bin/env node
/**
 * SEO audit for D.K.O.L.
 *
 * Usage:
 *   npm run build && npm run start        (in one terminal)
 *   npm run seo:audit                      (in another)
 *   SEO_AUDIT_BASE=https://www.dkol.ca npm run seo:audit   (audit production)
 *
 * Reads the sitemap index, fetches every listed page and checks: status,
 * title and description length, one H1, self-canonical, indexability,
 * reciprocal hreflang, valid JSON-LD, image alt text, broken internal links,
 * duplicate titles/descriptions, page weight. Also checks that ad landing
 * pages are noindex and absent from the sitemap.
 *
 * Writes reports/seo-audit.json and reports/seo-audit.md.
 * Exit code 1 if any error-level issue is found.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = (process.env.SEO_AUDIT_BASE || "http://localhost:3000").replace(/\/$/, "");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.dkol.ca").replace(/\/$/, "");
const LP_SAMPLE = ["/en/lp/web-design-canada", "/en/lp/landing-page-design?v=b"];

const issues = [];
const add = (level, url, check, detail = "") => issues.push({ level, url, check, detail });
const local = (u) => u.replace(SITE, BASE);
const pathOf = (u) => u.replace(SITE, "").replace(BASE, "") || "/";

const cache = new Map();
async function get(url) {
  if (cache.has(url)) return cache.get(url);
  const p = fetch(url, { redirect: "manual" })
    .then(async (r) => ({ status: r.status, headers: r.headers, text: r.headers.get("content-type")?.includes("html") || r.headers.get("content-type")?.includes("xml") ? await r.text() : "" }))
    .catch((e) => ({ status: 0, headers: new Headers(), text: "", error: String(e) }));
  cache.set(url, p);
  return p;
}

const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => decode((tag.match(new RegExp(`${name}="([^"]*)"`, "i")) || [])[1]);

function parse(html) {
  const head = html.split("</head>")[0];
  const metas = [...head.matchAll(/<meta [^>]*>/gi)].map((m) => m[0]);
  const links = [...head.matchAll(/<link [^>]*>/gi)].map((m) => m[0]);
  const meta = (n) => attr(metas.find((m) => new RegExp(`(name|property)="${n}"`, "i").test(m)) || "", "content");
  return {
    title: decode((head.match(/<title>([^<]*)<\/title>/) || [])[1] || ""),
    description: meta("description"),
    robots: metas.filter((m) => /name="robots"/i.test(m)).map((m) => attr(m, "content")),
    ogImage: meta("og:image"),
    canonical: attr(links.find((l) => /rel="canonical"/i.test(l)) || "", "href"),
    hreflang: links.filter((l) => /rel="alternate"/i.test(l) && /hreflang=/i.test(l)).map((l) => ({ lang: attr(l, "hreflang"), href: attr(l, "href") })),
    h1: (html.match(/<h1[\s>]/gi) || []).length,
    lang: (html.match(/<html[^>]* lang="([^"]+)"/) || [])[1],
    jsonld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    imgs: [...html.matchAll(/<img [^>]*>/gi)].map((m) => m[0]),
    hrefs: [...html.matchAll(/<a [^>]*href="([^"#]+)/gi)].map((m) => decode(m[1])).filter((h) => h.startsWith("/") && !h.startsWith("//")),
  };
}

async function sitemapUrls() {
  const idx = await get(`${BASE}/sitemap.xml`);
  if (idx.status !== 200) {
    add("error", "/sitemap.xml", "sitemap", `status ${idx.status}`);
    return [];
  }
  const sections = [...idx.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const s of sections) {
    const r = await get(local(s));
    if (r.status !== 200) add("error", pathOf(s), "sitemap section", `status ${r.status}`);
    urls.push(...[...r.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
  return [...new Set(urls)];
}

const pages = [];
const titles = new Map();
const descs = new Map();

async function auditPage(url) {
  const path = pathOf(url);
  const r = await get(local(url));
  if (r.status !== 200) return add("error", path, "status", `HTTP ${r.status}`);
  const p = parse(r.text);
  const kb = Math.round(Buffer.byteLength(r.text) / 1024);
  pages.push({ path, title: p.title, titleLength: p.title.length, descriptionLength: p.description.length, h1: p.h1, htmlKB: kb, jsonld: p.jsonld.length, hreflang: p.hreflang.map((h) => h.lang) });

  if (!p.title) add("error", path, "title", "missing");
  else if (p.title.length > 70) add("warning", path, "title length", `${p.title.length} chars (aim ≤ 65)`);
  else if (p.title.length < 15) add("warning", path, "title length", `${p.title.length} chars`);
  if (!p.description) add("error", path, "description", "missing");
  else if (p.description.length > 170 || p.description.length < 70) add("warning", path, "description length", `${p.description.length} chars (aim 70–160)`);
  if (p.h1 !== 1) add("error", path, "h1", `${p.h1} H1 elements`);
  if (!p.lang) add("error", path, "html lang", "missing");
  if (p.canonical !== url) add("error", path, "canonical", `expected self, got ${p.canonical || "none"}`);
  if (p.robots.some((x) => /noindex/i.test(x))) add("error", path, "robots", "page in sitemap is noindex");
  if (p.robots.length > 1) add("warning", path, "robots", "more than one robots meta tag");
  if (!p.ogImage) add("warning", path, "og:image", "missing");
  for (const [i, j] of p.jsonld.entries()) {
    try {
      JSON.parse(j);
    } catch {
      add("error", path, "json-ld", `block ${i + 1} is invalid JSON`);
    }
  }
  if (p.jsonld.length === 0) add("warning", path, "json-ld", "no structured data");
  for (const img of p.imgs) if (!/ alt="/i.test(img)) add("error", path, "img alt", attr(img, "src").slice(0, 80));
  if (kb > 600) add("warning", path, "html size", `${kb} KB`);

  // hreflang reciprocity
  if (p.hreflang.length) {
    if (!p.hreflang.some((h) => h.href === url)) add("error", path, "hreflang", "does not include itself");
    for (const h of p.hreflang.filter((h) => h.lang !== "x-default" && h.href !== url)) {
      const other = await get(local(h.href));
      if (other.status !== 200) {
        add("error", path, "hreflang", `${h.lang} → HTTP ${other.status}`);
        continue;
      }
      if (!parse(other.text).hreflang.some((x) => x.href === url)) add("error", path, "hreflang", `${h.lang} version does not link back`);
    }
  }

  // internal links
  for (const href of new Set(p.hrefs)) {
    const target = `${BASE}${href}`;
    const t = await get(target);
    if (t.status >= 400 || t.status === 0) add("error", path, "broken link", `${href} → ${t.status}`);
  }

  if (titles.has(p.title)) add("error", path, "duplicate title", `same as ${titles.get(p.title)}`);
  else titles.set(p.title, path);
  if (p.description && descs.has(p.description)) add("error", path, "duplicate description", `same as ${descs.get(p.description)}`);
  else descs.set(p.description, path);
}

async function main() {
  const started = Date.now();
  const robots = await get(`${BASE}/robots.txt`);
  if (robots.status !== 200) add("error", "/robots.txt", "robots.txt", `status ${robots.status}`);
  else {
    const txt = await fetch(`${BASE}/robots.txt`).then((r) => r.text());
    if (!/Sitemap:\s*\S+\/sitemap\.xml/i.test(txt)) add("error", "/robots.txt", "robots.txt", "no Sitemap line");
    if (/Disallow:\s*\/\s*$/m.test(txt)) add("error", "/robots.txt", "robots.txt", "whole site is disallowed");
  }

  const urls = await sitemapUrls();
  if (urls.some((u) => u.includes("/lp/"))) add("error", "/sitemap.xml", "sitemap", "contains noindex ad landing pages");
  if (urls.some((u) => !u.startsWith(SITE))) add("error", "/sitemap.xml", "sitemap", `URLs not on ${SITE}`);
  for (const u of urls) await auditPage(u);

  for (const lp of LP_SAMPLE) {
    const r = await get(`${BASE}${lp}`);
    if (r.status !== 200) add("error", lp, "landing page", `HTTP ${r.status}`);
    else if (!parse(r.text).robots.some((x) => /noindex/i.test(x))) add("error", lp, "landing page", "must be noindex");
  }
  const nf = await get(`${BASE}/en/this-page-does-not-exist`);
  if (nf.status !== 404) add("error", "/en/this-page-does-not-exist", "404", `returned ${nf.status}`);

  const errors = issues.filter((i) => i.level === "error");
  const warnings = issues.filter((i) => i.level === "warning");
  const report = { base: BASE, site: SITE, date: new Date().toISOString(), seconds: Math.round((Date.now() - started) / 1000), pagesAudited: pages.length, errors: errors.length, warnings: warnings.length, issues, pages };

  mkdirSync("reports", { recursive: true });
  writeFileSync("reports/seo-audit.json", JSON.stringify(report, null, 2));
  const md = [
    `# SEO audit — ${report.date.slice(0, 10)}`,
    "",
    `Base: ${BASE} · Pages audited: ${pages.length} · Errors: ${errors.length} · Warnings: ${warnings.length}`,
    "",
    "## Issues",
    "",
    issues.length ? "| Level | Page | Check | Detail |\n|---|---|---|---|\n" + issues.map((i) => `| ${i.level} | ${i.url} | ${i.check} | ${i.detail.replace(/\|/g, "\\|")} |`).join("\n") : "No issues found.",
    "",
    "## Pages",
    "",
    "| Page | Title chars | Description chars | H1 | JSON-LD | HTML KB | hreflang |",
    "|---|---|---|---|---|---|---|",
    ...pages.map((p) => `| ${p.path} | ${p.titleLength} | ${p.descriptionLength} | ${p.h1} | ${p.jsonld} | ${p.htmlKB} | ${p.hreflang.join(", ") || "—"} |`),
    "",
  ].join("\n");
  writeFileSync("reports/seo-audit.md", md);

  console.log(`SEO audit of ${BASE}: ${pages.length} pages, ${errors.length} errors, ${warnings.length} warnings.`);
  for (const i of issues.slice(0, 40)) console.log(`  ${i.level.toUpperCase()}  ${i.url}  ${i.check}  ${i.detail}`);
  if (issues.length > 40) console.log(`  … ${issues.length - 40} more in reports/seo-audit.md`);
  console.log("Reports: reports/seo-audit.json, reports/seo-audit.md");
  process.exit(errors.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
