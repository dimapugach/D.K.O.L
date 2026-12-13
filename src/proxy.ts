import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { lpBySlug, lpVariants, type Variant } from "./content/landing-pages";

const intl = createMiddleware(routing);

/**
 * A/B testing for ad landing pages: /en/lp/<slug> is rewritten to one of its
 * variants. ?v=a|b|c forces a variant (for QA and for ads that point to a
 * specific one). The assignment is remembered in a cookie only if the visitor
 * allowed analytics; otherwise each visit is assigned afresh.
 */
function landingPageVariant(request: NextRequest) {
  const m = request.nextUrl.pathname.match(/^\/en\/lp\/([a-z0-9-]+)\/?$/);
  const page = m && lpBySlug(m[1]);
  if (!page) return null;
  const variants = lpVariants(page);
  const forced = request.nextUrl.searchParams.get("v") as Variant | null;
  const cookieName = `dkol_ab_${page.slug.replace(/-/g, "_")}`;
  const saved = request.cookies.get(cookieName)?.value as Variant | undefined;
  const variant =
    forced && variants.includes(forced) ? forced : saved && variants.includes(saved) ? saved : variants[Math.floor(Math.random() * variants.length)];
  const url = request.nextUrl.clone();
  url.pathname = `/en/lp/${page.slug}/${variant}`;
  const res = NextResponse.rewrite(url);
  const consent = request.cookies.get("dkol_consent")?.value ?? "";
  if (!forced && consent.includes("a")) {
    res.cookies.set(cookieName, variant, { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax", secure: request.nextUrl.protocol === "https:" });
  }
  return res;
}

export default function proxy(request: NextRequest) {
  const lp = landingPageVariant(request);
  if (lp) return lp;

  // Remember the visitor's language: "/" goes to the saved locale if any.
  if (request.nextUrl.pathname === "/") {
    const saved = request.cookies.get("NEXT_LOCALE")?.value;
    if (saved && (routing.locales as readonly string[]).includes(saved)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${saved}`;
      return NextResponse.redirect(url);
    }
  }
  return intl(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
