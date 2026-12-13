import type { Block, Faq } from "@/components/seo/blocks";

/**
 * Unique content for location pages.
 * Facts used here are general public facts (official languages, time zones,
 * privacy laws). D.K.O.L is based in Winnipeg and works remotely; these pages
 * never claim local offices or local clients.
 */
export type LocationContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  blocks: Block[];
  faqs: Faq[];
};

const remoteFaq = (place: string): Faq => ({
  q: `Do you have an office in ${place}?`,
  a: "No. D.K.O.L is based in Winnipeg, Manitoba, and works with clients remotely by email, phone and video call. Everything from the first conversation to launch can be done online.",
});

export const provinceContent: Record<string, LocationContent> = {
  manitoba: {
    metaTitle: "Web Design Manitoba | Website Development in Winnipeg & MB | D.K.O.L",
    metaDescription: "Manitoba web design studio based in Winnipeg. Custom websites, landing pages and online stores for businesses across Manitoba. Request a free quote.",
    h1: "Web Design and Website Development in Manitoba",
    intro: "D.K.O.L is based in Winnipeg, so Manitoba is home. We design and build websites, landing pages and online stores for Manitoba businesses — from Winnipeg to Brandon, Steinbach and beyond.",
    blocks: [
      {
        h: "A Manitoba-based team on Central Time",
        p: [
          "Working with a studio in your own province and time zone makes communication simple: calls fit into your working day, and we understand the local market and seasons — including how much a business calendar can change between summer and winter.",
          "Manitoba’s economy includes agriculture, manufacturing, transportation and a wide range of service businesses. Each of these needs something different from a website, and we plan the structure around your customers rather than a template.",
        ],
      },
      {
        h: "English, French and more",
        p: [
          "Manitoba has a long-established Francophone community, centred in Saint-Boniface, as well as many residents who speak other languages at home. If you serve customers in French or another language, we can build a multilingual website with a separate page for each language.",
        ],
      },
    ],
    faqs: [
      { q: "Are you really based in Manitoba?", a: "Yes. D.K.O.L is based in Winnipeg, Manitoba." },
      { q: "Do you work with businesses outside Winnipeg?", a: "Yes. We work remotely with businesses anywhere in Manitoba and across Canada." },
    ],
  },
  saskatchewan: {
    metaTitle: "Web Design Saskatchewan | Websites for Saskatoon & Regina Businesses | D.K.O.L",
    metaDescription: "Website design and development for Saskatchewan businesses in Saskatoon, Regina and across the province. Remote work from a neighbouring province. Free quote.",
    h1: "Website Design for Saskatchewan Businesses",
    intro: "We design and build websites for businesses in Saskatoon, Regina and across Saskatchewan. Our studio is next door in Winnipeg, and we work with Saskatchewan clients remotely.",
    blocks: [
      {
        h: "Same time of day for most of the year",
        p: [
          "Most of Saskatchewan stays on Central Standard Time all year and does not change clocks. In summer that means Saskatchewan matches Calgary’s clock time, while in winter it matches Winnipeg’s. We plan meetings with this in mind so nobody misses a call.",
        ],
      },
      {
        h: "Websites for a province of wide distances",
        p: [
          "Saskatchewan businesses often serve customers spread across large rural areas — agriculture, equipment, trades and transportation are good examples. A clear website with service areas, a reliable request form and pages that load fast on mobile networks helps customers who may be far from your location.",
        ],
        list: ["Service area pages", "Fast loading on rural mobile connections", "Quote forms tailored to your work", "Equipment or product catalogs"],
      },
    ],
    faqs: [remoteFaq("Saskatchewan"), { q: "Can you build a catalog for equipment or parts?", a: "Yes. A product catalog website with categories, search and a request form works well for equipment and parts suppliers." }],
  },
  alberta: {
    metaTitle: "Web Design Alberta | Websites for Calgary & Edmonton Businesses | D.K.O.L",
    metaDescription: "Website design and development for Alberta businesses in Calgary, Edmonton and across the province. Privacy-aware forms, fast mobile pages. Free quote.",
    h1: "Website Design and Development for Alberta Businesses",
    intro: "We create websites, landing pages and online stores for businesses in Calgary, Edmonton, Red Deer and across Alberta, working remotely from Winnipeg.",
    blocks: [
      {
        h: "Privacy rules in Alberta",
        p: [
          "Alberta has its own private-sector privacy law, the Personal Information Protection Act (PIPA), which applies to many businesses instead of the federal PIPEDA. When we build contact and request forms, we collect only the information you need and link to a clear privacy policy. Your privacy policy itself should be reviewed by you or your advisor.",
        ],
      },
      {
        h: "Websites for competitive markets",
        p: [
          "Calgary and Edmonton are large, competitive markets for trades, professional services and retail. A fast website with a dedicated page for each service, real photos and an easy request form gives you a better chance of standing out in search and in ads.",
        ],
        list: ["Dedicated service pages", "Landing pages for Google Ads", "Conversion tracking with consent", "Speed and Core Web Vitals"],
      },
    ],
    faqs: [remoteFaq("Alberta"), { q: "Which time zone do you plan meetings in?", a: "Alberta is on Mountain Time, one hour behind Winnipeg. We schedule calls in your local time." }],
  },
  "british-columbia": {
    metaTitle: "Web Design British Columbia | Vancouver & Victoria Websites | D.K.O.L",
    metaDescription: "Website design and development for British Columbia businesses in Vancouver, Victoria, Kelowna and across BC. Multilingual websites and privacy-aware forms.",
    h1: "Website Design for British Columbia Businesses",
    intro: "From Metro Vancouver to Victoria and the Okanagan, we design and build websites for BC businesses remotely — with careful attention to speed, accessibility and multilingual audiences.",
    blocks: [
      {
        h: "Multilingual audiences",
        p: [
          "Many British Columbians speak a language other than English or French at home, and some businesses serve customers in several languages. We can build websites with separate language versions and correct hreflang tags so search engines show each visitor the right version.",
        ],
      },
      {
        h: "Privacy rules in BC",
        p: [
          "British Columbia has its own private-sector privacy law, the Personal Information Protection Act (PIPA). We keep forms minimal, explain how data is used and only load analytics and advertising tags after visitors consent. The final privacy policy should be reviewed by you or your advisor.",
        ],
      },
      {
        h: "Planning across time zones",
        p: ["Most of BC is on Pacific Time, two hours behind Winnipeg. We schedule calls in the morning or afternoon that suit your day."],
      },
    ],
    faqs: [remoteFaq("British Columbia"), { q: "Can you build a website in English and another language?", a: "Yes. We build multilingual websites, including right-to-left languages, with a separate address for each language." }],
  },
  ontario: {
    metaTitle: "Web Design Ontario | Websites for Toronto, Ottawa & Ontario Businesses | D.K.O.L",
    metaDescription: "Website design and development for Ontario businesses in Toronto, Ottawa, Mississauga, Hamilton and beyond. Accessible (WCAG) websites, fast and SEO-ready.",
    h1: "Website Design and Development for Ontario Businesses",
    intro: "We design and build websites for businesses across Ontario — the GTA, Ottawa, Hamilton, Kitchener-Waterloo, London and smaller communities — working remotely from Winnipeg.",
    blocks: [
      {
        h: "Accessibility and the AODA",
        p: [
          "The Accessibility for Ontarians with Disabilities Act (AODA) requires many Ontario organisations, including private businesses with 50 or more employees, to make their public websites conform to WCAG 2.0 Level AA. We design and build to WCAG principles — contrast, keyboard navigation, text alternatives and screen reader support — whatever the size of your business. Whether the AODA applies to you should be confirmed by your organisation.",
        ],
      },
      {
        h: "Standing out in a crowded market",
        p: [
          "Ontario is Canada’s most populous province, and most industries are competitive online. Dedicated service pages, clear local information, honest content and fast pages help both search visibility and conversion.",
        ],
        list: ["WCAG-minded design and development", "Service and location page structure", "Landing pages for ads", "Bilingual English–French options"],
      },
    ],
    faqs: [remoteFaq("Ontario"), { q: "Is your work accessible?", a: "We design and test to WCAG 2.2 AA principles. A formal audit by an accessibility specialist can be arranged separately if you need certification." }],
  },
  quebec: {
    metaTitle: "Web Design Quebec | Bilingual English–French Websites | D.K.O.L",
    metaDescription: "Bilingual website design for Quebec businesses in Montreal, Quebec City, Laval and Gatineau. French-first websites, Law 25-aware consent and forms.",
    h1: "Bilingual Website Design for Quebec Businesses",
    intro: "Businesses in Quebec need websites that work in French first. We design and build bilingual French–English websites for companies in Montreal, Quebec City, Laval, Gatineau and across the province, working remotely.",
    blocks: [
      {
        h: "French on Quebec business websites",
        p: [
          "Under Quebec’s Charter of the French Language, as amended by Bill 96, businesses operating in Quebec generally must make their commercial websites available in French, and other language versions should not be more prominent or more complete than the French one. We build the French version as a full, equal version with its own URLs. For your specific obligations, refer to the Office québécois de la langue française (OQLF) or a legal advisor.",
        ],
      },
      {
        h: "Law 25 and cookie consent",
        p: [
          "Quebec’s Law 25 modernised privacy rules for private businesses, including transparency about tracking technologies. Our websites load optional analytics and advertising tags only after the visitor gives consent, and the visitor can change that choice at any time.",
        ],
      },
    ],
    faqs: [
      remoteFaq("Quebec"),
      { q: "Do you write the French content?", a: "You can provide your French texts, or we can prepare drafts for review by a fluent speaker or professional translator before publication." },
    ],
  },
  "nova-scotia": {
    metaTitle: "Web Design Nova Scotia | Websites for Halifax Businesses | D.K.O.L",
    metaDescription: "Website design and development for Nova Scotia businesses in Halifax, Dartmouth, Sydney and Truro. Accessible, fast websites and seasonal tourism pages.",
    h1: "Website Design for Nova Scotia Businesses",
    intro: "We design and build websites for businesses in Halifax, Dartmouth, Cape Breton and across Nova Scotia, working remotely from Winnipeg.",
    blocks: [
      {
        h: "Accessibility in Nova Scotia",
        p: [
          "Nova Scotia’s Accessibility Act set the goal of an accessible province by 2030. Accessible websites are part of that picture, and they are simply better for every visitor. We design with clear contrast, readable text, keyboard navigation and screen reader support.",
        ],
      },
      {
        h: "Tourism and seasonal businesses",
        p: [
          "Tourism, hospitality and ocean-related businesses are important in Nova Scotia, and many are seasonal. We can design websites where seasonal hours, booking links and offers are easy to update without a redesign.",
        ],
        list: ["Seasonal hours and banners", "Booking and reservation links", "English and French versions for Acadian communities", "Fast mobile pages for visitors on the road"],
      },
    ],
    faqs: [remoteFaq("Nova Scotia"), { q: "Which time zone are you in?", a: "We are on Central Time, two hours behind Atlantic Time. We schedule calls during your working day." }],
  },
  "new-brunswick": {
    metaTitle: "Web Design New Brunswick | Bilingual Websites Moncton & Fredericton | D.K.O.L",
    metaDescription: "Bilingual English–French website design for New Brunswick businesses in Moncton, Fredericton, Saint John and Dieppe. Separate URLs and hreflang for each language.",
    h1: "Bilingual Website Design for New Brunswick",
    intro: "New Brunswick is Canada’s only officially bilingual province. We build English–French websites for businesses in Moncton, Fredericton, Saint John, Dieppe and across the province, working remotely.",
    blocks: [
      {
        h: "Doing bilingual websites properly",
        p: [
          "A bilingual website is more than a translation button. Each language should have its own address, its own page titles and descriptions, and hreflang tags that tell search engines which version to show. The language switcher should keep visitors on the same page, not send them back to the home page.",
        ],
        list: ["Separate URLs for English and French", "Translated titles, descriptions and forms", "hreflang tags", "Language switcher that stays on the same page"],
      },
      {
        h: "Serving customers across the Maritimes",
        p: ["Many New Brunswick businesses also serve customers in Nova Scotia and Prince Edward Island. Clear service area information helps visitors know whether you can help them."],
      },
    ],
    faqs: [remoteFaq("New Brunswick"), { q: "Do I need both languages?", a: "It depends on your customers. Private businesses are not generally required to be bilingual in New Brunswick, but many choose to be to reach both communities." }],
  },
  "newfoundland-and-labrador": {
    metaTitle: "Web Design Newfoundland and Labrador | St. John’s Websites | D.K.O.L",
    metaDescription: "Website design for businesses in St. John’s, Mount Pearl, Corner Brook and across Newfoundland and Labrador. Fast, mobile-first websites. Remote work.",
    h1: "Website Design for Newfoundland and Labrador Businesses",
    intro: "We design and build websites for businesses in St. John’s, Mount Pearl, Corner Brook and across Newfoundland and Labrador, working remotely from Winnipeg.",
    blocks: [
      {
        h: "Planning around Newfoundland Time",
        p: [
          "Newfoundland Time is two and a half hours ahead of Central Time, and much of Labrador uses Atlantic Time. We schedule calls for the late morning and afternoon in your time zone, so they fit both working days.",
        ],
      },
      {
        h: "Websites for tourism, trades and ocean businesses",
        p: [
          "Tourism, fisheries, energy and the trades are important parts of the province’s economy. Visitors often look you up on a phone while travelling or on the job site, so we keep pages light, readable and quick to load, with contact options always visible.",
        ],
        list: ["Mobile-first layouts", "Lightweight pages for slower connections", "Seasonal information", "Simple request forms"],
      },
    ],
    faqs: [remoteFaq("Newfoundland and Labrador"), { q: "Can you help with a website for a seasonal tourism business?", a: "Yes. We design websites where seasonal dates, hours and booking links are easy to update." }],
  },
  "prince-edward-island": {
    metaTitle: "Web Design PEI | Websites for Charlottetown & Summerside Businesses | D.K.O.L",
    metaDescription: "Website design for Prince Edward Island businesses in Charlottetown, Summerside and across PEI. Tourism-ready websites with seasonal updates. Remote work.",
    h1: "Website Design for Prince Edward Island Businesses",
    intro: "We design and build websites for businesses in Charlottetown, Summerside and across Prince Edward Island, working remotely from Winnipeg.",
    blocks: [
      {
        h: "Built for a seasonal economy",
        p: [
          "Tourism, agriculture and fisheries play a big role on the Island, and many businesses are busiest in summer. We plan websites where seasonal hours, menus, offers and booking links can be changed quickly, so the website always reflects what is open today.",
        ],
        list: ["Seasonal banners and hours", "Booking and reservation links", "Photo galleries", "English and French versions if needed"],
      },
      {
        h: "Visitors from away",
        p: ["Many visitors find PEI businesses before they arrive. Clear maps, directions and contact details on mobile make the difference between a visit and a missed opportunity."],
      },
    ],
    faqs: [remoteFaq("Prince Edward Island"), { q: "Can I update seasonal information myself?", a: "Yes. We can set up a simple way to edit hours, banners and offers." }],
  },
  yukon: {
    metaTitle: "Web Design Yukon | Websites for Whitehorse Businesses | D.K.O.L",
    metaDescription: "Website design for Yukon businesses in Whitehorse, Dawson City and Watson Lake. Lightweight, fast websites for tourism and local services. Remote work.",
    h1: "Website Design for Yukon Businesses",
    intro: "We design and build websites for businesses in Whitehorse, Dawson City, Watson Lake and across Yukon, working entirely remotely from Winnipeg.",
    blocks: [
      {
        h: "Yukon time and remote collaboration",
        p: [
          "Yukon stays on UTC−7 all year, so the time difference with Winnipeg changes with the seasons. We confirm meeting times in your local time and keep most communication in writing, so nothing depends on catching a call.",
        ],
      },
      {
        h: "Light, fast and tourism-ready",
        p: [
          "Tourism, mining and local services are important in Yukon, and connections outside the main centres can be slower. We keep pages lightweight and make sure key information — hours, location, contact and booking — appears without waiting for heavy images.",
        ],
        list: ["Lightweight pages", "Seasonal tour and booking information", "English and French versions (both official languages in Yukon)", "Clear contact options"],
      },
    ],
    faqs: [remoteFaq("Yukon"), { q: "Can you work with a small, seasonal business?", a: "Yes. A focused website or landing page can be a good start for a seasonal business." }],
  },
  "northwest-territories": {
    metaTitle: "Web Design Northwest Territories | Yellowknife Websites | D.K.O.L",
    metaDescription: "Website design for businesses and organisations in Yellowknife, Hay River, Inuvik and across the Northwest Territories. Multilingual, lightweight websites.",
    h1: "Website Design for the Northwest Territories",
    intro: "We design and build websites for businesses and organisations in Yellowknife, Hay River, Inuvik and across the Northwest Territories, working remotely from Winnipeg.",
    blocks: [
      {
        h: "A territory of many languages",
        p: [
          "The Northwest Territories recognises 11 official languages, including several Indigenous languages. If your organisation publishes information in more than one language, we can build a structure with separate language versions and make sure the fonts and layout display every language correctly.",
        ],
      },
      {
        h: "Designed for northern connections",
        p: [
          "Internet access in smaller communities can be slower and more expensive. We keep page weight low, compress images and avoid unnecessary scripts, so the website remains usable on limited connections.",
        ],
        list: ["Low page weight", "Multilingual structure", "Accessible, readable design", "Simple content updates"],
      },
    ],
    faqs: [remoteFaq("the Northwest Territories"), { q: "Which time zone do you plan calls in?", a: "The Northwest Territories uses Mountain Time, one hour behind Winnipeg. We schedule calls in your local time." }],
  },
  nunavut: {
    metaTitle: "Web Design Nunavut | Websites for Iqaluit Businesses & Organisations | D.K.O.L",
    metaDescription: "Website design for businesses and organisations in Iqaluit and across Nunavut. Lightweight pages and multilingual structure including Inuktut. Remote work.",
    h1: "Website Design for Nunavut",
    intro: "We design and build websites for businesses and organisations in Iqaluit, Rankin Inlet, Cambridge Bay and across Nunavut, working remotely from Winnipeg.",
    blocks: [
      {
        h: "Inuktut, English and French",
        p: [
          "Nunavut’s official languages are Inuktut (Inuktitut and Inuinnaqtun), English and French. Inuktitut is commonly written in syllabics, which need fonts and layouts that display them correctly. We test the website with the languages you publish in, and texts in each language should be provided or reviewed by fluent speakers.",
        ],
      },
      {
        h: "Lightweight pages for limited bandwidth",
        p: [
          "Connectivity in Nunavut can be limited and costly. We build pages that load the essential text first, keep images small and avoid heavy video, so that information is available to everyone.",
        ],
        list: ["Very low page weight", "Text-first layouts", "Multilingual structure", "Accessible design"],
      },
      {
        h: "Across three time zones",
        p: ["Nunavut spans Eastern, Central and Mountain time zones. We confirm meeting times in your community’s local time."],
      },
    ],
    faqs: [remoteFaq("Nunavut"), { q: "Can you translate content into Inuktut?", a: "We do not translate Inuktut ourselves. We build the structure and work with the texts provided by your organisation or its translators." }],
  },
};

/** Canada hub page, English and French. */
export const canadaHub = {
  en: {
    metaTitle: "Web Design Canada | Website Development for Canadian Businesses | D.K.O.L",
    metaDescription:
      "Canadian web design studio based in Winnipeg. Custom websites, landing pages, online stores and bilingual sites for businesses in every province and territory. Free quote.",
    h1: "Web Design and Website Development for Businesses Across Canada",
    intro:
      "D.K.O.L is a web design studio based in Winnipeg, Manitoba. We design and build websites, landing pages and online stores for Canadian businesses and work with clients remotely — wherever they are in the country.",
    blocks: [
      {
        h: "How we work with clients across Canada",
        p: [
          "Everything from the first conversation to launch can be done online: a call or video meeting to understand your business, a written plan and estimate, design reviews by shared link, and a launch checklist we go through together. We schedule calls in your time zone.",
        ],
        list: ["One point of contact", "Written scope and estimate before work starts", "Design previews by link", "Calls in your local time", "Bilingual English–French websites", "Support after launch"],
      },
      {
        h: "Built for Canadian requirements",
        p: [
          "Canadian websites often need things that generic templates ignore: French versions for Quebec customers, privacy notices for PIPEDA and provincial laws, consent for marketing emails under CASL, accessibility in line with WCAG, and sales tax handling that differs by province for online stores. We plan for these from the start.",
        ],
      },
    ] as Block[],
    faqs: [
      { q: "Do you have offices in other provinces?", a: "No. We are based in Winnipeg and work with clients across Canada remotely." },
      { q: "Can you build a bilingual English–French website?", a: "Yes. Each language gets its own pages and addresses, and search engines are told which version to show." },
      { q: "How much does a website cost?", a: "It depends on the type of website, the number of pages and the features you need. We prepare an individual estimate after a short conversation." },
    ] as Faq[],
  },
  fr: {
    metaTitle: "Conception de sites Web au Canada | Création de site Web | D.K.O.L",
    metaDescription:
      "Studio de conception Web établi à Winnipeg. Sites Web sur mesure, pages d’atterrissage, boutiques en ligne et sites bilingues pour les entreprises de partout au Canada.",
    h1: "Conception et développement de sites Web pour les entreprises canadiennes",
    intro:
      "D.K.O.L est un studio de conception Web établi à Winnipeg (Manitoba). Nous concevons et développons des sites Web, des pages d’atterrissage et des boutiques en ligne pour les entreprises canadiennes, et travaillons à distance avec nos clients, où qu’ils soient au pays.",
    blocks: [
      {
        h: "Notre façon de travailler partout au Canada",
        p: [
          "Tout peut se faire en ligne, de la première discussion au lancement : un appel ou une vidéoconférence pour comprendre votre entreprise, un plan et une estimation écrits, la révision du design par lien partagé et une liste de vérification de lancement passée en revue ensemble. Nous planifions les appels selon votre fuseau horaire.",
        ],
        list: ["Un seul interlocuteur", "Portée et estimation écrites avant le début des travaux", "Aperçus du design par lien", "Appels à votre heure locale", "Sites bilingues français–anglais", "Soutien après le lancement"],
      },
      {
        h: "Pensé pour les exigences canadiennes",
        p: [
          "Les sites Web canadiens ont souvent des besoins que les gabarits génériques ignorent : une version française complète pour la clientèle québécoise, des avis de confidentialité conformes à la LPRPDE et aux lois provinciales, le consentement aux messages électroniques selon la LCAP, l’accessibilité selon les WCAG et des taxes de vente qui varient selon la province pour les boutiques en ligne. Nous en tenons compte dès le départ.",
        ],
      },
    ] as Block[],
    faqs: [
      { q: "Avez-vous des bureaux dans d’autres provinces?", a: "Non. Nous sommes établis à Winnipeg et travaillons à distance avec des clients de partout au Canada." },
      { q: "Pouvez-vous créer un site bilingue français–anglais?", a: "Oui. Chaque langue a ses propres pages et adresses, et les moteurs de recherche savent quelle version afficher." },
      { q: "Combien coûte un site Web?", a: "Cela dépend du type de site, du nombre de pages et des fonctionnalités nécessaires. Nous préparons une estimation personnalisée après une courte discussion." },
    ] as Faq[],
  },
};

/** French Quebec page (/fr/conception-site-web/quebec). */
export const quebecFr: LocationContent = {
  metaTitle: "Conception de site Web au Québec | Sites bilingues | D.K.O.L",
  metaDescription:
    "Conception de sites Web bilingues pour les entreprises du Québec : Montréal, Québec, Laval, Gatineau. Version française complète, consentement conforme à la Loi 25.",
  h1: "Conception de sites Web pour les entreprises du Québec",
  intro:
    "Au Québec, un site Web d’entreprise doit d’abord fonctionner en français. Nous concevons et développons des sites bilingues français–anglais pour les entreprises de Montréal, de Québec, de Laval, de Gatineau et de partout dans la province, en travaillant à distance.",
  blocks: [
    {
      h: "Le français sur les sites Web d’entreprise",
      p: [
        "En vertu de la Charte de la langue française, modifiée par la Loi 96, les entreprises qui exercent leurs activités au Québec doivent généralement rendre leur site Web commercial accessible en français, et les autres versions linguistiques ne devraient pas être plus visibles ni plus complètes que la version française. Nous créons la version française comme une version complète et égale, avec ses propres adresses. Pour vos obligations précises, consultez l’Office québécois de la langue française (OQLF) ou un conseiller juridique.",
      ],
    },
    {
      h: "Loi 25 et consentement aux témoins",
      p: [
        "La Loi 25 a modernisé les règles de protection des renseignements personnels au Québec, notamment la transparence sur les technologies de suivi. Nos sites ne chargent les balises facultatives d’analytique et de publicité qu’après le consentement du visiteur, qui peut modifier son choix en tout temps.",
      ],
      list: ["Version française complète", "Adresses distinctes pour chaque langue", "Balises hreflang fr-CA et en-CA", "Bannière de consentement aux témoins", "Formulaires minimaux", "Consentement distinct aux messages marketing (LCAP)"],
    },
  ],
  faqs: [
    { q: "Avez-vous un bureau au Québec?", a: "Non. D.K.O.L est établie à Winnipeg (Manitoba) et travaille à distance avec ses clients, par courriel, téléphone et vidéoconférence." },
    { q: "Rédigez-vous le contenu en français?", a: "Vous pouvez fournir vos textes en français, ou nous pouvons préparer des ébauches qui seront révisées par une personne de langue maternelle française ou un traducteur professionnel avant la publication." },
  ],
};

/** Winnipeg city page (/en/web-design/manitoba/winnipeg). */
export const winnipeg: LocationContent = {
  metaTitle: "Web Design Winnipeg | Website Development in Winnipeg, MB | D.K.O.L",
  metaDescription:
    "Winnipeg web design studio. Custom websites, landing pages and online stores for Winnipeg businesses. Local team on Central Time. Request a free quote from D.K.O.L.",
  h1: "Web Design in Winnipeg",
  intro:
    "D.K.O.L is a Winnipeg web design studio. We design and build websites, landing pages and online stores for Winnipeg businesses — and we are in the same city and time zone as you.",
  blocks: [
    {
      h: "Why work with a Winnipeg studio",
      p: [
        "Being in the same city makes communication easier: calls happen during your working day, we understand the local market and seasons, and you know exactly who is building your website.",
        "We design every website for the business, not from a template, and we explain each step in plain language — from structure and design to launch and support.",
      ],
      list: ["Same time zone (Central Time)", "Custom design, not templates", "Mobile-first and fast", "English, French and other languages", "Clear written scope and estimate", "Support after launch"],
    },
    {
      h: "Websites for Winnipeg’s businesses",
      p: [
        "Winnipeg’s economy is broad: manufacturing, transportation and logistics, construction and trades, health care, food and hospitality, retail and many professional services. Each needs a different kind of website. A contractor needs service pages and a quote form; a restaurant needs a readable menu and booking; a clinic needs calm, accessible information. We start from what your customers need to see.",
      ],
    },
    {
      h: "Bilingual Winnipeg",
      p: [
        "Winnipeg is home to Saint-Boniface, one of the largest Francophone communities in Western Canada, and to many residents who speak other languages. A bilingual or multilingual website can help you reach more of the city.",
      ],
    },
  ],
  faqs: [
    { q: "Are you based in Winnipeg?", a: "Yes. D.K.O.L is based in Winnipeg, Manitoba." },
    { q: "What areas around Winnipeg do you work with?", a: "We work with businesses in Winnipeg and the surrounding communities, and remotely with businesses anywhere in Canada." },
    { q: "How do we start?", a: "Send a short description of your project through the form. We will reply by email to discuss the details and prepare an individual estimate." },
  ],
};
