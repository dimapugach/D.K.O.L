import type { Block } from "@/components/seo/blocks";
import type { ServiceSlug } from "@/data/canada-locations";

/**
 * Blog articles (English). No invented statistics, prices or quotes.
 * Legal topics are general information, not legal advice.
 */
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string;
  updated?: string;
  minutes: number;
  intro: string;
  sections: Block[];
  services: ServiceSlug[];
};

export const posts: Post[] = [
  {
    slug: "what-affects-website-cost-canada",
    title: "What Affects the Cost of a Website in Canada?",
    metaTitle: "What Affects the Cost of a Website in Canada? | D.K.O.L Blog",
    description: "The main factors that change the cost of a business website: type of site, number of pages, design, features, content, languages and ongoing support.",
    published: "2026-12-13",
    minutes: 6,
    intro:
      "“How much does a website cost?” is the first question most business owners ask, and the honest answer is: it depends. This article explains what it depends on, so you can plan your budget and compare quotes more confidently.",
    sections: [
      {
        h: "1. The type of website",
        p: [
          "A one-page landing page, a multi-page business website, a product catalog and an online store are very different projects. An online store, for example, needs product management, a cart, checkout, payment integration, tax settings and order notifications — each of which takes time to plan, build and test.",
        ],
      },
      {
        h: "2. The number of unique pages",
        p: [
          "What matters is not only how many pages you have, but how many different page layouts are needed. Ten service pages built on one shared layout take less design work than ten pages that each need a unique structure.",
        ],
      },
      {
        h: "3. Custom design versus a template",
        p: [
          "A template is quicker to start with but limits how your website looks and works. A custom design is planned around your brand and your customers’ questions. Many projects sit in between: a custom design built on proven, reusable components.",
        ],
      },
      {
        h: "4. Features and integrations",
        p: ["Every feature adds planning, development and testing. Common examples:"],
        list: ["Online booking or scheduling", "Online payments", "Customer accounts", "Multilingual versions", "CRM or email marketing integration", "Admin panel to edit content"],
      },
      {
        h: "5. Content: texts, photos and translations",
        p: [
          "Content is often underestimated. If you provide ready texts and real photos, the project moves faster. If you need help writing texts, preparing images or translating into French, that work needs to be part of the plan.",
        ],
      },
      {
        h: "6. Canadian requirements",
        p: [
          "Depending on where your customers are, you may need a French version for Quebec, a privacy policy that reflects PIPEDA or a provincial law, a cookie consent banner, CASL-compliant consent for marketing emails, accessibility in line with WCAG, and sales tax handling by province for an online store.",
        ],
      },
      {
        h: "7. Support after launch",
        p: [
          "Hosting, domain renewal, updates and content changes continue after launch. Ask every provider what is included after the website goes live and how further changes are handled.",
        ],
      },
      {
        h: "How to get an accurate estimate",
        p: [
          "Prepare a short description of your business, the main goal of the website, a list of the pages and features you think you need, and a few websites you like. With that, a provider can give you a much more accurate estimate. At D.K.O.L we prepare individual estimates after a short conversation — we do not publish fixed prices because no two projects are the same.",
        ],
      },
    ],
    services: ["web-design", "website-development", "ecommerce-development"],
  },
  {
    slug: "landing-page-vs-website",
    title: "Landing Page or Full Website: Which Does Your Business Need?",
    metaTitle: "Landing Page vs Website: Which Does Your Business Need? | D.K.O.L",
    description: "The difference between a landing page and a multi-page website, when each one makes sense, and how they work together for advertising and search.",
    published: "2026-12-13",
    minutes: 5,
    intro:
      "A landing page and a website are not competitors — they do different jobs. Choosing the right one depends on what you want visitors to do and how they find you.",
    sections: [
      {
        h: "What a landing page is",
        p: [
          "A landing page is a single page focused on one offer and one action: send a request, book a call, register for an event. It usually has no main menu, so the visitor is not distracted. Landing pages are commonly used for advertising campaigns, product launches and special offers.",
        ],
      },
      {
        h: "What a business website is",
        p: [
          "A multi-page website presents your whole business: services, about, examples of work, FAQ and contact. It helps visitors who are comparing providers, and it gives search engines several pages to understand and show for different searches.",
        ],
      },
      {
        h: "When a landing page is enough",
        list: ["You sell one main product or service", "You are testing a new offer", "You run a short campaign or event", "You need to start advertising quickly"],
      },
      {
        h: "When you need a full website",
        list: ["You offer several different services", "Customers research before they contact you", "You want to be found in search for many topics", "You need pages in more than one language"],
      },
      {
        h: "Using both together",
        p: [
          "Many businesses have a main website for search and reputation, plus dedicated landing pages for their ads. A search ad for “kitchen renovation” works better when it leads to a page about kitchen renovations than to a general home page. The main website and the landing pages share the same brand and contact details.",
        ],
      },
    ],
    services: ["landing-page-design", "business-websites"],
  },
  {
    slug: "website-launch-checklist-small-business",
    title: "Website Launch Checklist for Canadian Small Businesses",
    metaTitle: "Website Launch Checklist for Small Businesses in Canada | D.K.O.L",
    description: "A practical checklist to review before launching a business website: content, mobile, forms, speed, SEO basics, privacy, consent and analytics.",
    published: "2026-12-13",
    minutes: 7,
    intro:
      "Launching a website is exciting, and it is easy to miss something important in the final days. Use this checklist before you go live — or to review a website that is already online.",
    sections: [
      {
        h: "Content",
        list: ["Business name, contact details and hours are correct everywhere", "No placeholder text or images left", "Every service has a clear description", "Prices and promises are ones you can actually keep", "Spelling checked in every language"],
      },
      {
        h: "Mobile and accessibility",
        list: ["Every page works on a small phone", "Text is readable without zooming", "Buttons are large enough to tap", "The site can be used with a keyboard", "Images have meaningful alternative text"],
      },
      {
        h: "Forms",
        list: ["Every form sends to the right email address", "A success message appears only when the message was really sent", "Errors are clearly explained", "Spam protection is enabled", "You have sent a real test from your phone"],
      },
      {
        h: "Speed",
        list: ["Images are compressed and correctly sized", "No unnecessary scripts or plugins", "Pages load quickly on a mobile network"],
      },
      {
        h: "Search basics",
        list: ["Each page has a unique title and description", "One clear H1 heading per page", "An XML sitemap exists and robots.txt allows crawling", "The website is added to Google Search Console and Bing Webmaster Tools", "Google Business Profile shows the same name, website and contact details"],
      },
      {
        h: "Privacy, consent and Canadian rules",
        p: [
          "Publish a privacy policy that explains what you collect and why. If you use analytics or advertising tags, load them only after the visitor consents, and give a way to change that choice. If you want to send marketing emails, ask for separate, unticked consent as required by CASL. If you serve customers in Quebec, review your French-language and Law 25 obligations. This is general information — check your specific obligations with a professional.",
        ],
      },
      {
        h: "Analytics",
        list: ["Analytics installed with your own account", "Form submissions tracked as conversions", "Campaign links tagged with UTM parameters", "Someone on your team knows how to read the reports"],
      },
    ],
    services: ["website-development", "seo-optimization", "website-maintenance"],
  },
  {
    slug: "french-on-quebec-business-websites",
    title: "French on Quebec Business Websites: A Practical Guide",
    metaTitle: "French on Quebec Business Websites: Bill 96 Basics | D.K.O.L Blog",
    description: "General guide to French-language requirements for business websites serving Quebec, and how to build a bilingual website properly. Not legal advice.",
    published: "2026-12-13",
    minutes: 6,
    intro:
      "If your business operates in Quebec or sells to customers there, French on your website is not optional in most cases. This article explains the general principles and how to structure a bilingual website. It is general information, not legal advice.",
    sections: [
      {
        h: "The general rule",
        p: [
          "Quebec’s Charter of the French Language, strengthened by Bill 96 in 2022, requires that commercial publications of businesses operating in Quebec — and websites are commercial publications — be available in French. A version in another language may exist, but it should not be more prominent or more complete than the French version.",
          "Exact obligations depend on your situation. The Office québécois de la langue française (OQLF) publishes guidance, and a legal advisor can confirm what applies to your business.",
        ],
      },
      {
        h: "What “available in French” means in practice",
        list: ["Every page that exists in English also exists in French", "Menus, buttons, forms and error messages are translated", "Product descriptions and prices are available in French", "Terms, privacy policy and cookie banner are available in French", "The French version is not hidden or harder to reach"],
      },
      {
        h: "How to structure a bilingual website",
        p: [
          "Give each language its own address, for example /fr/ and /en/, so that each version can be indexed separately. Add hreflang tags (fr-CA and en-CA) so that search engines show the right version, and make the language switcher keep the visitor on the same page.",
          "Avoid automatic redirects based only on browser language: they can prevent search engines and some visitors from reaching the other version.",
        ],
      },
      {
        h: "Translation quality",
        p: [
          "Machine translation can be a starting point, but a business website should be reviewed by a fluent French speaker. Canadian French also has its own vocabulary — for example, “courriel” for email and “soumission” for a quote — which Quebec customers will notice.",
        ],
      },
      {
        h: "Privacy and Law 25",
        p: [
          "Quebec’s Law 25 also changed privacy requirements, including transparency about tracking technologies. A consent banner that loads analytics and advertising tags only after consent, with an easy way to change the choice later, is a good practice for any Canadian website.",
        ],
      },
    ],
    services: ["multilingual-websites", "website-development"],
  },
  {
    slug: "how-to-prepare-content-for-new-website",
    title: "How to Prepare Content for Your New Website",
    metaTitle: "How to Prepare Content for a New Business Website | D.K.O.L Blog",
    description: "A step-by-step guide to preparing texts, photos and information before your website project starts — so it moves faster and looks better.",
    published: "2026-12-13",
    minutes: 5,
    intro:
      "Content is the most common reason website projects slow down. The good news: you can prepare most of it before the project starts. Here is what to gather and how.",
    sections: [
      {
        h: "Start with your customers’ questions",
        p: [
          "Write down the ten questions customers ask most often before they buy from you. What do you offer? Where do you work? How does the process go? What happens after they contact you? Each answer is the start of a section on your website.",
        ],
      },
      {
        h: "Describe each service",
        list: ["Who it is for", "What is included", "How the process works", "What the customer needs to prepare", "What makes your approach different — in facts, not slogans"],
      },
      {
        h: "Photos: real beats stock",
        p: [
          "Photos of your team, your premises and your real work build trust much faster than stock images. A modern phone in good daylight is often enough. Collect them in folders by topic, and keep the original files.",
        ],
      },
      {
        h: "Gather the practical details",
        list: ["Business name exactly as registered", "Contact email and phone number", "Address or service area", "Opening hours, including holidays", "Logo in a vector format if you have it", "Links to your social media and Google Business Profile"],
      },
      {
        h: "Be careful with claims",
        p: [
          "Only publish reviews, numbers and awards that are real and that you can prove. If you do not have case studies yet, it is better to say so and show your process. Honest content builds trust and avoids problems with advertising and consumer protection rules.",
        ],
      },
      {
        h: "Plan your languages",
        p: [
          "If your website will be bilingual, plan who will write or review each language. It is easier to prepare both versions together than to translate everything at the end.",
        ],
      },
    ],
    services: ["business-websites", "website-redesign", "multilingual-websites"],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
