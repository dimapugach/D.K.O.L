import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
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
