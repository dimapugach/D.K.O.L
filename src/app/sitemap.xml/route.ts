import { indexXml, xmlHeaders } from "@/lib/sitemap-data";

export const dynamic = "force-static";

/** Sitemap index: lists the section sitemaps under /sitemaps/. */
export function GET() {
  return new Response(indexXml(), { headers: xmlHeaders });
}
