import type { ServiceType } from "@/config/pricing";
import type { ServiceSlug } from "@/data/canada-locations";
import type { Block, Faq } from "@/components/seo/blocks";

/**
 * English service pages (/en/services/[slug]).
 * Honest content only: no prices, no fixed timelines, no guarantees,
 * no client names or statistics. Everything is agreed per project.
 */
export type ServiceContent = {
  slug: ServiceSlug;
  name: string;
  formType: ServiceType;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  short: string;
  blocks: Block[];
  faqs: Faq[];
  industries: string[];
};

export const services: ServiceContent[] = [
  {
    slug: "web-design",
    name: "Web Design",
    formType: "business",
    metaTitle: "Web Design Services in Canada | Custom Website Design | D.K.O.L",
    metaDescription:
      "Custom web design for Canadian businesses: clear structure, brand-matched visuals, mobile-first layouts and accessible, fast pages. Request a free quote from D.K.O.L.",
    h1: "Custom Web Design for Canadian Businesses",
    intro:
      "We design websites around what your visitors need to find and what you want them to do next — call, write or buy. Every layout is drawn for your brand, not taken from a template, and is planned for phones first.",
    short: "Custom, mobile-first website design built around your brand and your customers’ next step.",
    blocks: [
      {
        h: "What our web design work covers",
        p: [
          "Design starts before colours and fonts. We first agree on the pages you need, the order of information on each page and the action every page should lead to. Only then do we create the visual design and show it to you for feedback.",
        ],
        list: [
          "Site map and page structure",
          "Wireframes for key pages",
          "Visual design matched to your brand",
          "Mobile, tablet and desktop layouts",
          "Accessible colour contrast and readable type",
          "Design handed over to development without guesswork",
        ],
      },
      {
        h: "How we approach design",
        p: [
          "A good business website is easy to scan. We use clear headings, short sections and visible calls to action, so a visitor understands within seconds what you offer and how to contact you.",
          "We also design with performance in mind: fewer heavy effects, optimised images and system-friendly fonts help pages load quickly on mobile networks.",
        ],
      },
    ],
    faqs: [
      { q: "Do you use templates?", a: "No. We design each website for the specific business. We may reuse proven patterns such as a clear header or a contact block, but the layout and visual style are made for you." },
      { q: "Can I see the design before development starts?", a: "Yes. We share the design for the key pages and adjust it based on your feedback before we start building." },
      { q: "How much does web design cost?", a: "It depends on the number of pages, the complexity of the design and the features you need. We prepare an individual estimate after a short conversation about your project." },
    ],
    industries: ["restaurants", "construction", "beauty-salons", "professional-services"],
  },
  {
    slug: "website-development",
    name: "Website Development",
    formType: "business",
    metaTitle: "Website Development Canada | Fast, Secure Websites | D.K.O.L",
    metaDescription:
      "Website development for Canadian businesses with modern, fast and secure technology. Responsive pages, contact forms, multilingual support and SEO-ready code by D.K.O.L.",
    h1: "Website Development That Is Fast, Secure and Easy to Grow",
    intro:
      "We turn an approved design into a working website using modern web technology. The result is fast on phones, safe to run, readable for search engines and ready for new pages when your business grows.",
    short: "Modern, fast and secure website development with clean, maintainable code.",
    blocks: [
      {
        h: "What is included in development",
        list: [
          "Responsive front-end built from your design",
          "Contact and request forms with spam protection",
          "Search-friendly page titles, descriptions and structured data",
          "Image optimisation and fast loading",
          "Security headers and HTTPS setup",
          "Analytics connection, if you want it",
        ],
      },
      {
        h: "Technology we use",
        p: [
          "We usually build with Next.js and React, which let us create very fast static pages and add interactive features where they are useful. For online stores and content-heavy sites we discuss the right platform with you during planning, so that you can manage content in the way that suits you.",
          "We test every website on different screen sizes and browsers before launch.",
        ],
      },
    ],
    faqs: [
      { q: "Will I own the website?", a: "Ownership of the code, domain and content is set out in the agreement for your project. We discuss it openly before work starts." },
      { q: "Can you work with a design I already have?", a: "Yes. If you already have a design, we can review it and build the website from it, suggesting improvements where needed." },
      { q: "How long does development take?", a: "It depends on the size of the project and how quickly content and feedback are ready. We agree on a realistic schedule together before starting." },
    ],
    industries: ["medical-clinics", "real-estate", "professional-services", "home-services"],
  },
  {
    slug: "landing-page-design",
    name: "Landing Page Design",
    formType: "landing",
    metaTitle: "Landing Page Design Canada | High-Converting Landing Pages | D.K.O.L",
    metaDescription:
      "Landing pages for Google Ads, social campaigns and product launches: one clear offer, persuasive structure, fast loading and lead forms with tracking. Free quote from D.K.O.L.",
    h1: "Landing Pages Built Around One Clear Action",
    intro:
      "A landing page has one job: turn a visitor from an ad, an email or a social post into an enquiry. We plan the message, the order of sections and the form so that the next step is always obvious.",
    short: "Focused one-page sites for ads, launches and special offers, ready for tracking.",
    blocks: [
      {
        h: "What makes a landing page work",
        p: [
          "The headline should match the ad or link the visitor clicked. The page should answer the most common objections — what is included, how the process works, what happens after the request — and the form should ask only for what you really need.",
        ],
        list: [
          "Headline matched to your campaign",
          "Benefits and proof you can actually show",
          "Short, mobile-friendly lead form",
          "Fast loading on mobile networks",
          "Conversion tracking ready (Google Ads, GA4)",
          "Optional A/B variants of the headline",
        ],
      },
      {
        h: "Ready for advertising",
        p: [
          "We can prepare the page for Google Ads and other campaigns: separate tracking for form submissions, capture of campaign parameters (UTM) for your reports, and a page structure that supports a good landing page experience.",
          "We do not run or pay for ads on your behalf unless you ask us to and approve the budget.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a full website to run ads?", a: "Not always. A focused landing page is often enough for a single offer or campaign. If you plan several services, a business website with dedicated pages may work better." },
      { q: "Can you set up conversion tracking?", a: "Yes. We can connect Google Analytics 4, Google Ads conversion tracking or Google Tag Manager using your own accounts, with a cookie consent banner." },
      { q: "Can you test different versions of the page?", a: "Yes. We can prepare two or three headline variants and show you how to compare them in your analytics." },
    ],
    industries: ["home-services", "fitness-studios", "beauty-salons", "auto-services"],
  },
  {
    slug: "ecommerce-development",
    name: "E-Commerce Development",
    formType: "ecommerce",
    metaTitle: "E-Commerce Website Development Canada | Online Stores | D.K.O.L",
    metaDescription:
      "Online stores for Canadian businesses: product catalog, filters, cart, checkout and online payments, built mobile-first. Request an individual estimate from D.K.O.L.",
    h1: "Online Stores That Are Easy to Browse and Easy to Buy From",
    intro:
      "We build online stores with clear product pages, helpful filters and a short checkout. The platform and payment provider are chosen with you during planning, based on your products, volume and how you want to manage orders.",
    short: "Product catalog, cart, checkout and online payments, designed mobile-first.",
    blocks: [
      {
        h: "Store features we can build",
        list: [
          "Product catalog with categories and variants",
          "Search and filters",
          "Cart and checkout",
          "Online payment integration",
          "Order notifications by email",
          "Admin area to manage products and orders",
        ],
      },
      {
        h: "Selling in Canada",
        p: [
          "Canadian stores often need prices in Canadian dollars, sales taxes that differ by province (GST, HST, PST or QST), shipping options across a large country and, for customers in Quebec, French-language product information. We plan these requirements with you and configure the store accordingly; tax and legal settings should be confirmed with your accountant.",
        ],
      },
    ],
    faqs: [
      { q: "Which payment providers can you connect?", a: "We work with established payment providers that support Canadian businesses. The choice depends on your needs, and the provider’s own fees and terms apply." },
      { q: "Can I manage products myself?", a: "Yes. We set up an admin area where you can add products, change prices and see orders, and we show you how to use it." },
      { q: "Can you move my existing store?", a: "Often yes. We first review your current store and data, then plan the migration so that products, customers and search visibility are handled carefully." },
    ],
    industries: ["retail-stores", "restaurants", "fitness-studios", "beauty-salons"],
  },
  {
    slug: "website-redesign",
    name: "Website Redesign",
    formType: "redesign",
    metaTitle: "Website Redesign Canada | Modernize Your Website | D.K.O.L",
    metaDescription:
      "Website redesign for businesses whose site looks outdated, loads slowly or brings few enquiries. Audit, modern design, better mobile experience and careful migration.",
    h1: "Website Redesign Without Losing What Already Works",
    intro:
      "If your website looks dated, is slow on phones or rarely brings enquiries, a redesign can help. We start by reviewing the current site so that we keep the pages, content and search visibility that already work.",
    short: "A modern design, faster pages and clearer structure — without losing what works.",
    blocks: [
      {
        h: "How a redesign works",
        list: [
          "Review of the current website and its analytics",
          "List of pages to keep, merge or remove",
          "New structure and modern visual design",
          "Faster, mobile-first rebuild",
          "Redirects from old addresses to new ones",
          "Check of titles, descriptions and indexing after launch",
        ],
      },
      {
        h: "Protecting your search visibility",
        p: [
          "Changing page addresses without redirects can cost a website its search positions. During a redesign we map every important old URL to its new page and set up permanent redirects, then check that search engines can crawl the new site.",
        ],
      },
    ],
    faqs: [
      { q: "Will my website be offline during the redesign?", a: "No. We build the new version separately and switch over only when it is ready and approved." },
      { q: "Can you keep my current content?", a: "Yes. We can keep, edit or rewrite your existing texts and images, depending on what you prefer." },
      { q: "Do you offer a free review first?", a: "Yes. You can request a free website review, and we will send you our observations about design, speed, mobile use and basic SEO." },
    ],
    industries: ["construction", "professional-services", "medical-clinics", "real-estate"],
  },
  {
    slug: "business-websites",
    name: "Business Websites",
    formType: "business",
    metaTitle: "Business Website Design Canada | Small Business Websites | D.K.O.L",
    metaDescription:
      "Multi-page business websites for Canadian small businesses: services, about, contact and request forms, multilingual options and SEO-ready structure. Free quote.",
    h1: "Business Websites for Canadian Small and Medium Businesses",
    intro:
      "A business website is where potential clients check who you are before they call. We build clear multi-page websites that present your services, explain how you work and make it easy to get in touch.",
    short: "Multi-page company websites that present your services and build trust.",
    blocks: [
      {
        h: "Typical pages",
        list: [
          "Home page with a clear offer",
          "A page for each main service",
          "About page and team",
          "Project gallery or examples",
          "FAQ",
          "Contact page with a request form",
        ],
      },
      {
        h: "Built to be found and to be trusted",
        p: [
          "Each service gets its own page with its own title and description, which helps search engines understand what you offer. Clear contact details, honest information about your process and real examples of your work help visitors trust you.",
        ],
      },
    ],
    faqs: [
      { q: "How many pages does a small business website need?", a: "It depends on how many services you offer and how much you want to explain. Many small businesses start with a handful of pages and add more over time." },
      { q: "Can the website be in English and French?", a: "Yes. We build multilingual websites with a separate address for each language and correct language tags for search engines." },
      { q: "Can I update the website myself?", a: "If you need it, we can set up a simple way for you to edit texts and images." },
    ],
    industries: ["professional-services", "home-services", "construction", "cleaning-services"],
  },
  {
    slug: "product-catalog",
    name: "Product Catalog Websites",
    formType: "catalog",
    metaTitle: "Product Catalog Website Canada | Online Catalog Design | D.K.O.L",
    metaDescription:
      "Catalog websites for manufacturers, wholesalers and suppliers: categories, product cards, search and price request forms, without the complexity of an online store.",
    h1: "Product Catalog Websites for Manufacturers and Suppliers",
    intro:
      "Not every business needs online checkout. A catalog website presents your full range with categories, detailed product cards and a request form, so buyers can ask for a price or availability in a few clicks.",
    short: "Categories, product cards, search and price requests — no checkout needed.",
    blocks: [
      {
        h: "Catalog features",
        list: [
          "Structured categories and sub-categories",
          "Detailed product cards with specifications",
          "Search across the catalog",
          "Price or quote request form",
          "Image galleries and downloadable sheets",
          "Simple catalog management",
        ],
      },
      {
        h: "When a catalog is the right choice",
        p: [
          "A catalog suits businesses where prices depend on volume, configuration or delivery, or where every sale involves a conversation. It can later be extended into a full online store if your needs change.",
        ],
      },
    ],
    faqs: [
      { q: "Can buyers request prices for several products at once?", a: "Yes. We can add a request list so a buyer can collect products and send one request." },
      { q: "Can you import my existing product list?", a: "Usually yes, from a spreadsheet or an export. We review the data format during planning." },
    ],
    industries: ["retail-stores", "construction", "trucking-logistics", "auto-services"],
  },
  {
    slug: "website-maintenance",
    name: "Website Maintenance & Support",
    formType: "support",
    metaTitle: "Website Maintenance & Support Canada | D.K.O.L",
    metaDescription:
      "Website maintenance for Canadian businesses: content updates, technical fixes, security updates, speed improvements and help with new features. Terms agreed individually.",
    h1: "Website Maintenance and Support After Launch",
    intro:
      "A website needs care after launch. We help keep it up to date, secure and fast: updating content, fixing issues, adding pages and checking that forms and analytics keep working.",
    short: "Content updates, fixes, security and speed — help when you need it.",
    blocks: [
      {
        h: "What support can include",
        list: [
          "Text, image and price updates",
          "New pages and sections",
          "Technical fixes",
          "Dependency and security updates",
          "Speed checks and improvements",
          "Form and analytics checks",
        ],
      },
      {
        h: "How support is arranged",
        p: [
          "The format of support — on request or regular — and its terms are agreed individually, based on how often your website changes and what you need. We also support websites we did not build, after a short technical review.",
        ],
      },
    ],
    faqs: [
      { q: "Do you support websites built by others?", a: "Yes, after a short review of the code and hosting so that we understand how the website works." },
      { q: "How quickly do you respond?", a: "Response times are part of the support terms we agree with you." },
    ],
    industries: ["medical-clinics", "restaurants", "professional-services", "non-profits"],
  },
  {
    slug: "seo-optimization",
    name: "SEO Optimization",
    formType: "support",
    metaTitle: "SEO Services for Small Business Websites in Canada | D.K.O.L",
    metaDescription:
      "Technical and on-page SEO for small business websites in Canada: page structure, titles, structured data, speed, local SEO and Google Business Profile guidance. No ranking guarantees.",
    h1: "SEO for Small Business Websites — Technical and On-Page",
    intro:
      "Search engine optimisation starts with a website that search engines can read and people want to use. We fix the technical foundation, structure pages around the services people search for and help you set up your local presence.",
    short: "Technical and on-page SEO, local SEO and Google Business Profile guidance.",
    blocks: [
      {
        h: "What we work on",
        list: [
          "Crawlability, indexing and sitemaps",
          "Page titles, descriptions and headings",
          "Structured data (Schema.org)",
          "Page speed and Core Web Vitals",
          "Service and location page structure",
          "Google Business Profile and Search Console setup guidance",
        ],
      },
      {
        h: "What we do not promise",
        p: [
          "No one can guarantee a specific position in Google. Rankings depend on competition, content, reputation and many factors outside a website. We focus on the work that is within our control and explain what we changed and why.",
          "We do not use paid links, hidden text, fake reviews or other practices that break search engine guidelines.",
        ],
      },
    ],
    faqs: [
      { q: "Can you guarantee first place on Google?", a: "No, and you should be careful with anyone who does. We improve the factors that are under our control and explain the results honestly." },
      { q: "Do you help with Google Business Profile?", a: "Yes. We can guide you through creating or improving your profile. Verification is done by you, as the business owner, with Google." },
      { q: "Is SEO a one-time job?", a: "The technical foundation is often done once, but search visibility usually benefits from regular content and updates." },
    ],
    industries: ["home-services", "dental-clinics", "law-firms", "real-estate"],
  },
  {
    slug: "multilingual-websites",
    name: "Multilingual Websites",
    formType: "business",
    metaTitle: "Multilingual & Bilingual Websites Canada | English, French & More | D.K.O.L",
    metaDescription:
      "Bilingual English–French and multilingual websites for Canadian businesses, with separate URLs, correct hreflang tags and right-to-left support for Hebrew and Arabic.",
    h1: "Bilingual and Multilingual Websites for Canada",
    intro:
      "Canada is a bilingual country, and many businesses serve customers in other languages too. We build websites where each language has its own address, correct language tags and a layout that works for both left-to-right and right-to-left scripts.",
    short: "English–French and multilingual sites with proper URLs, hreflang and RTL support.",
    blocks: [
      {
        h: "How we build multilingual websites",
        list: [
          "Separate URL for every language version",
          "hreflang tags so search engines show the right version",
          "Language switcher that keeps the visitor on the same page",
          "Right-to-left layout for Hebrew and Arabic",
          "Translated titles, descriptions and forms",
          "French versions for businesses serving Quebec",
        ],
      },
      {
        h: "About translation",
        p: [
          "Good multilingual websites need good translations. You can provide your own texts, or we can prepare drafts for your review. For legal or regulated content we recommend review by a professional translator.",
          "If you serve customers in Quebec, French-language requirements may apply to your website. Our guide to French on Quebec business websites explains the basics.",
        ],
      },
    ],
    faqs: [
      { q: "Is automatic translation enough?", a: "We do not recommend machine translation without review for a business website. It is better to have each language checked by a fluent speaker." },
      { q: "Can you add a language later?", a: "Yes. We plan the structure so that new language versions can be added without rebuilding the website." },
    ],
    industries: ["professional-services", "medical-clinics", "non-profits", "real-estate"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
