import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV !== "production";

// Third-party analytics/ads hosts are only allowed when the matching ID is
// configured, so an unconfigured site keeps a strict, first-party-only CSP.
const env = process.env;
const google = Boolean(env.NEXT_PUBLIC_GTM_ID || env.NEXT_PUBLIC_GA_ID || env.NEXT_PUBLIC_GOOGLE_ADS_ID);
const clarity = Boolean(env.NEXT_PUBLIC_CLARITY_ID);
const meta = Boolean(env.NEXT_PUBLIC_META_PIXEL_ID);
const extScript = [
  google && "https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com",
  clarity && "https://www.clarity.ms https://*.clarity.ms",
  meta && "https://connect.facebook.net",
].filter(Boolean).join(" ");
const extConnect = [
  google && "https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.google.com https://www.googleadservices.com",
  clarity && "https://*.clarity.ms https://c.bing.com",
  meta && "https://www.facebook.com https://connect.facebook.net",
].filter(Boolean).join(" ");
const extImg = [
  google && "https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.google.com https://www.google.ca",
  clarity && "https://*.clarity.ms https://c.bing.com",
  meta && "https://www.facebook.com",
].filter(Boolean).join(" ");
const extFrame = google ? "https://www.googletagmanager.com https://td.doubleclick.net" : "";
const sp = (s: string) => (s ? ` ${s}` : "");

// Content-Security-Policy. Next.js injects inline bootstrap scripts, so
// 'unsafe-inline' is needed for script-src unless you switch to nonces.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${sp(extScript)}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${sp(extImg)}`,
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}${sp(extConnect)}`,
  `frame-src ${extFrame || "'none'"}`,
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
