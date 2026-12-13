import type { ServiceType } from "@/config/pricing";
import type { ServiceSlug } from "@/data/canada-locations";

/**
 * Ad landing pages (/en/lp/[slug]) — noindex, for paid campaigns only.
 * Each page has headline variants for A/B testing (?v=a|b|c forces one).
 * No prices, deadlines or guarantees: the owner has not confirmed any.
 */
export type Variant = "a" | "b" | "c";
export type LandingPage = {
  slug: string;
  service: ServiceSlug;
  formType: ServiceType;
  eyebrow: string;
  variants: Partial<Record<Variant, { h1: string; sub: string }>> & { a: { h1: string; sub: string }; b: { h1: string; sub: string } };
  benefits: string[];
};

export const landingPages: LandingPage[] = [
  {
    slug: "web-design-canada",
    service: "web-design",
    formType: "business",
    eyebrow: "Web design for Canadian businesses",
    variants: {
      a: { h1: "A Custom Website for Your Canadian Business", sub: "Designed around your customers, built mobile-first, and planned with you step by step. Tell us about your project and get an individual estimate." },
      b: { h1: "Your Website Should Bring Enquiries — Not Just Look Nice", sub: "We plan every page around the action you want visitors to take: call, write or buy. Get a free, no-obligation estimate." },
      c: { h1: "Web Design From a Canadian Studio, Start to Launch", sub: "One team for structure, design and development. We work remotely with businesses across Canada." },
    },
    benefits: ["Custom design, no templates", "Mobile-first and fast", "SEO-ready structure", "Bilingual English–French options", "Written scope before work starts", "Support after launch"],
  },
  {
    slug: "website-development",
    service: "website-development",
    formType: "business",
    eyebrow: "Website development",
    variants: {
      a: { h1: "Fast, Secure Websites Built With Modern Technology", sub: "Responsive pages, working forms, search-friendly code and analytics with consent. Request an individual estimate." },
      b: { h1: "Need a Website Developer You Can Actually Reach?", sub: "Clear communication, a written plan and regular previews of your website as it is built." },
    },
    benefits: ["Modern, fast technology", "Forms with spam protection", "Security headers and HTTPS", "Search-friendly code and structured data", "Tested on phones, tablets and desktops", "Analytics with cookie consent"],
  },
  {
    slug: "landing-page-design",
    service: "landing-page-design",
    formType: "landing",
    eyebrow: "Landing pages for ads",
    variants: {
      a: { h1: "Landing Pages Built to Turn Ad Clicks Into Enquiries", sub: "One offer, one clear action, a short form and conversion tracking ready for Google Ads." },
      b: { h1: "Stop Sending Ad Traffic to Your Home Page", sub: "A dedicated landing page that matches your ad message. Ready for tracking and A/B tests." },
      c: { h1: "A Focused Landing Page for Your Next Campaign", sub: "Planned, designed and built around a single offer — with tracking you control." },
    },
    benefits: ["Headline matched to your ad", "Short mobile-friendly form", "Fast loading", "GA4 and Google Ads conversion tracking", "UTM capture in every lead", "Optional A/B headline variants"],
  },
  {
    slug: "ecommerce-website",
    service: "ecommerce-development",
    formType: "ecommerce",
    eyebrow: "Online stores",
    variants: {
      a: { h1: "An Online Store That Is Easy to Buy From", sub: "Product catalog, filters, cart and checkout with online payments — built mobile-first for Canadian customers." },
      b: { h1: "Ready to Sell Online in Canada?", sub: "We plan your store with you: products, payments, provincial sales taxes and shipping." },
    },
    benefits: ["Product catalog and filters", "Cart and checkout", "Online payment integration", "Order email notifications", "Admin area for products and orders", "French product pages for Quebec customers"],
  },
  {
    slug: "website-redesign",
    service: "website-redesign",
    formType: "redesign",
    eyebrow: "Website redesign",
    variants: {
      a: { h1: "Is Your Website Outdated? Let’s Redesign It", sub: "A modern design, faster pages and a clearer structure — while keeping what already works, including your search visibility." },
      b: { h1: "Your Website Is Losing Customers on Mobile", sub: "We review your current site and rebuild it mobile-first. Start with a free website review." },
    },
    benefits: ["Review of your current website", "Modern, mobile-first design", "Faster loading", "Redirects from old URLs", "Careful content migration", "No downtime during the switch"],
  },
  {
    slug: "business-website",
    service: "business-websites",
    formType: "business",
    eyebrow: "Small business websites",
    variants: {
      a: { h1: "A Professional Website for Your Small Business", sub: "Services, about, contact and request forms — clear, credible and easy to find." },
      b: { h1: "Customers Check Your Website Before They Call", sub: "Make sure they find a clear, trustworthy website with an easy way to contact you." },
    },
    benefits: ["A page for every service", "Clear contact and request forms", "Real photos and honest content", "Search-friendly structure", "Bilingual options", "Easy content updates"],
  },
  {
    slug: "winnipeg-web-design",
    service: "web-design",
    formType: "business",
    eyebrow: "Winnipeg web design",
    variants: {
      a: { h1: "Web Design in Winnipeg, by a Winnipeg Studio", sub: "Same city, same time zone. Custom websites, landing pages and online stores for Winnipeg businesses." },
      b: { h1: "Looking for a Web Designer in Winnipeg?", sub: "D.K.O.L is based in Winnipeg. Tell us about your project and get an individual estimate." },
    },
    benefits: ["Based in Winnipeg", "Central Time calls", "Custom design", "Mobile-first and fast", "English, French and more", "Support after launch"],
  },
  {
    slug: "small-business-website",
    service: "business-websites",
    formType: "business",
    eyebrow: "For small businesses",
    variants: {
      a: { h1: "A Website That Works as Hard as You Do", sub: "Clear pages, a fast mobile experience and an easy way for customers to reach you." },
      b: { h1: "Get Your Small Business Online — the Right Way", sub: "We guide you through structure, content, design and launch, step by step." },
    },
    benefits: ["Step-by-step process", "Help preparing content", "Mobile-first design", "Google Business Profile guidance", "Privacy and consent built in", "Individual estimate"],
  },
  {
    slug: "bilingual-website",
    service: "multilingual-websites",
    formType: "business",
    eyebrow: "Bilingual websites",
    variants: {
      a: { h1: "Bilingual English–French Websites, Done Properly", sub: "Separate URLs, correct hreflang tags and a language switcher that keeps visitors on the same page." },
      b: { h1: "Serving Customers in Quebec? Your Website Needs French", sub: "We build complete French versions alongside English — not a translate button." },
    },
    benefits: ["Full French and English versions", "Separate URLs per language", "hreflang fr-CA / en-CA", "Translated forms and messages", "Cookie consent with Law 25 in mind", "More languages on request"],
  },
];

export const lpBySlug = (slug: string) => landingPages.find((p) => p.slug === slug);
export const lpVariants = (p: LandingPage) => (Object.keys(p.variants) as Variant[]).sort();
