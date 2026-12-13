import { sectionXml, sitemapSections, xmlHeaders, type SitemapSection } from "@/lib/sitemap-data";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return sitemapSections.map((s) => ({ section: `${s}.xml` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ section: string }> }) {
  const name = (await params).section.replace(/\.xml$/, "") as SitemapSection;
  if (!sitemapSections.includes(name)) return new Response("Not found", { status: 404 });
  return new Response(sectionXml(name), { headers: xmlHeaders });
}
