import type { ServiceSlug } from "@/data/canada-locations";
import type { ServiceType } from "@/config/pricing";
import type { Faq } from "@/components/seo/blocks";

/**
 * English industry pages (/en/industries/[slug]).
 * These describe what a website for the industry typically needs.
 * They do not claim D.K.O.L has clients in these industries; the
 * portfolio shows design concepts only.
 */
export type IndustryContent = {
  slug: string;
  name: string;
  formType: ServiceType;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  needs: string[];
  pages: string[];
  note: string;
  faqs: Faq[];
  services: ServiceSlug[];
};

const t = (name: string) => `Website Design for ${name} in Canada | D.K.O.L`;

export const industries: IndustryContent[] = [
  {
    slug: "restaurants",
    name: "Restaurants & Cafes",
    formType: "business",
    metaTitle: t("Restaurants & Cafes"),
    metaDescription: "Restaurant and cafe websites with an easy-to-read menu, opening hours, map, reservations and online ordering links. Mobile-first design by D.K.O.L.",
    h1: "Restaurant and Cafe Websites That Make People Hungry",
    intro: "Most restaurant visitors are on a phone and want three things fast: the menu, the hours and how to get there or book. We design around those answers first and let your food photos do the rest.",
    needs: ["Menu as real text, not a PDF", "Opening hours and holiday changes", "Map and directions", "Reservation or ordering links", "Photo gallery", "Allergen and dietary notes"],
    pages: ["Home", "Menu", "Reservations", "Private events", "Gallery", "Contact and location"],
    note: "A text menu is readable by search engines and screen readers and easy to update when prices change — unlike a scanned PDF.",
    faqs: [
      { q: "Can customers order online through the website?", a: "Yes. We can link to your ordering service or build a simple ordering flow, depending on what you use today." },
      { q: "Can I change the menu myself?", a: "Yes. We can set up an easy way to edit dishes and prices." },
    ],
    services: ["web-design", "ecommerce-development", "website-maintenance"],
  },
  {
    slug: "construction",
    name: "Construction Companies",
    formType: "business",
    metaTitle: t("Construction Companies"),
    metaDescription: "Websites for construction companies and general contractors: services, project galleries, service areas and quote request forms. Request a free quote.",
    h1: "Websites for Construction Companies and General Contractors",
    intro: "Clients choosing a builder want to see the type of work you do, where you work and how to request a quote. A clear website with real project photos and a straightforward request form answers those questions before the first call.",
    needs: ["Services by project type", "Gallery of completed work", "Service area", "Quote request form with project details", "Licences and insurance information", "Process from estimate to completion"],
    pages: ["Home", "Residential", "Commercial", "Projects", "About", "Request a quote"],
    note: "Real photos of your own projects build far more trust than stock images. We help you organise them by project type.",
    faqs: [
      { q: "Can clients upload photos or plans with their request?", a: "We can add file upload to the quote form if you need it, with limits on file type and size for security." },
      { q: "Can you show the areas we serve?", a: "Yes. We can add a service area section and, where it makes sense, pages for the main regions you work in." },
    ],
    services: ["business-websites", "website-redesign", "seo-optimization"],
  },
  {
    slug: "real-estate",
    name: "Real Estate Agents & Brokerages",
    formType: "business",
    metaTitle: t("Real Estate Agents"),
    metaDescription: "Real estate websites for agents and brokerages: listing pages, search and filters, neighbourhood guides and viewing request forms.",
    h1: "Real Estate Websites for Agents and Brokerages",
    intro: "Buyers and sellers compare agents online before they call. A professional website with your listings, local knowledge and an easy way to book a viewing helps you stand out from a profile on a portal.",
    needs: ["Listing pages with photos and details", "Search and filters", "Viewing request form", "Seller valuation request", "Neighbourhood guides", "Agent profile and contact"],
    pages: ["Home", "Listings", "Sell with us", "Neighbourhoods", "About", "Contact"],
    note: "Listing data feeds depend on your board and its rules. We review what data you are allowed to display before planning the integration.",
    faqs: [
      { q: "Can you connect MLS® listings?", a: "Possibly, depending on your board’s rules and the data feed you have access to. We check this with you during planning." },
      { q: "Can the website be bilingual?", a: "Yes, with a separate address for each language version." },
    ],
    services: ["website-development", "multilingual-websites", "seo-optimization"],
  },
  {
    slug: "beauty-salons",
    name: "Beauty Salons & Spas",
    formType: "business",
    metaTitle: t("Beauty Salons & Spas"),
    metaDescription: "Beauty salon and spa websites with a services list, team profiles, gallery and online booking. Elegant, mobile-first design by D.K.O.L.",
    h1: "Beauty Salon and Spa Websites with Easy Online Booking",
    intro: "Clients of salons and spas usually book from their phone. We design calm, elegant websites with a clear list of services, your team and a booking button that is always within reach.",
    needs: ["Services list with descriptions", "Online booking or booking link", "Team profiles", "Before-and-after gallery", "Gift cards", "Opening hours and location"],
    pages: ["Home", "Services", "Team", "Gallery", "Book now", "Contact"],
    note: "If you already use a booking system, we usually connect it to the website rather than replace it.",
    faqs: [
      { q: "Can you connect my current booking app?", a: "In most cases yes — by a booking button, an embedded widget or a link, depending on what your app supports." },
      { q: "Should I show prices?", a: "That is your choice. Many salons show starting prices; others prefer a consultation. We design the services page either way." },
    ],
    services: ["web-design", "landing-page-design", "website-maintenance"],
  },
  {
    slug: "medical-clinics",
    name: "Medical Clinics",
    formType: "business",
    metaTitle: t("Medical Clinics"),
    metaDescription: "Medical clinic websites with departments, practitioner profiles, appointment requests and accessible patient information. Privacy-conscious forms.",
    h1: "Clear, Accessible Websites for Medical Clinics",
    intro: "Patients look for practical information: services, practitioners, hours, location and how to book. We design calm, accessible clinic websites and keep forms minimal, so that sensitive health details are not collected through a general contact form.",
    needs: ["Services and departments", "Practitioner profiles", "Appointment request or booking link", "Accessible design and readable text", "Patient information and policies", "Location, parking and hours"],
    pages: ["Home", "Services", "Our team", "New patients", "Book an appointment", "Contact"],
    note: "Health information is sensitive. We recommend using a dedicated, compliant booking system for appointments and keeping the website contact form for general questions only.",
    faqs: [
      { q: "Is the contact form suitable for medical details?", a: "We recommend that patients do not send health details through a general website form. We add a short notice and link to your official booking channel instead." },
      { q: "Can the website meet accessibility standards?", a: "We design to WCAG 2.2 AA principles: contrast, keyboard navigation, readable text and screen reader support." },
    ],
    services: ["website-development", "multilingual-websites", "website-maintenance"],
  },
  {
    slug: "dental-clinics",
    name: "Dental Clinics",
    formType: "business",
    metaTitle: t("Dental Clinics"),
    metaDescription: "Dental clinic websites with treatments, team, new patient information, insurance notes and online booking. Mobile-first, accessible design.",
    h1: "Dental Clinic Websites That Welcome New Patients",
    intro: "People choosing a dentist want to know if you accept new patients, which treatments you offer and how easy it is to book. We build friendly, clear websites that answer those questions on the first screen.",
    needs: ["Treatments explained in plain language", "New patient information", "Online booking link", "Team and clinic photos", "Insurance and payment notes", "Emergency contact information"],
    pages: ["Home", "Treatments", "New patients", "Our team", "Book online", "Contact"],
    note: "Plain-language treatment pages help nervous patients understand what to expect, and give search engines clear topics for each page.",
    faqs: [
      { q: "Can each treatment have its own page?", a: "Yes. Separate treatment pages are easier to read and help search engines understand your services." },
      { q: "Can you add online booking?", a: "We connect the booking system you use, or add a request form if you prefer to confirm appointments by phone." },
    ],
    services: ["web-design", "seo-optimization", "website-maintenance"],
  },
  {
    slug: "law-firms",
    name: "Law Firms",
    formType: "business",
    metaTitle: t("Law Firms"),
    metaDescription: "Professional websites for law firms and lawyers: practice areas, lawyer profiles, consultation requests and clear disclaimers. Bilingual options.",
    h1: "Professional Websites for Law Firms",
    intro: "A law firm website should feel trustworthy and calm. We present your practice areas, your lawyers and a confidential way to request a consultation, with the disclaimers your profession requires.",
    needs: ["Practice area pages", "Lawyer profiles", "Consultation request form", "Disclaimer and privacy notices", "Articles and legal updates", "Bilingual versions if needed"],
    pages: ["Home", "Practice areas", "Our lawyers", "Resources", "Book a consultation", "Contact"],
    note: "Advertising rules for lawyers are set by each provincial law society. Content and claims on the website should be reviewed by the firm for compliance.",
    faqs: [
      { q: "Can the website say we are the best firm in the city?", a: "We avoid unverifiable claims. Law society rules restrict some marketing statements, so we keep the language factual." },
      { q: "Can clients book consultations online?", a: "Yes, through a request form or a link to your scheduling tool." },
    ],
    services: ["business-websites", "multilingual-websites", "seo-optimization"],
  },
  {
    slug: "professional-services",
    name: "Accountants & Consultants",
    formType: "business",
    metaTitle: t("Accountants & Consultants"),
    metaDescription: "Websites for accountants, bookkeepers and consultants: services, team, resources and consultation requests. Clear, credible design.",
    h1: "Websites for Accountants, Bookkeepers and Consultants",
    intro: "Clients choose an accountant or consultant they can trust. We build credible, easy-to-navigate websites that explain your services, show who you are and make the first contact simple.",
    needs: ["Service pages for each offer", "Team and credentials", "Consultation booking", "Resource or blog section", "Secure document portal link", "Seasonal notices (for example, tax season)"],
    pages: ["Home", "Services", "Who we help", "Team", "Resources", "Contact"],
    note: "Documents should be exchanged through a secure portal, not a website form. We can link your existing portal from the website.",
    faqs: [
      { q: "Can we publish articles?", a: "Yes. A resources section helps clients and gives search engines more useful content about your expertise." },
      { q: "Can you link our client portal?", a: "Yes. We add a clear link or button to the secure portal you already use." },
    ],
    services: ["business-websites", "website-maintenance", "seo-optimization"],
  },
  {
    slug: "home-services",
    name: "Home Services (Plumbing, HVAC, Electrical)",
    formType: "landing",
    metaTitle: "Websites for Plumbers, HVAC & Electricians | D.K.O.L",
    metaDescription: "Websites for plumbers, HVAC technicians and electricians: service pages, service areas, emergency contact and quote forms ready for Google Ads.",
    h1: "Websites for Plumbers, HVAC Technicians and Electricians",
    intro: "When a furnace or a pipe fails, people search on their phone and call the first company that looks reliable. Your website should show what you fix, where you work and how to reach you — immediately.",
    needs: ["Service pages (repair, installation, maintenance)", "Service area", "Prominent phone and request buttons", "Licences and certifications", "Seasonal offers", "Landing pages for ads"],
    pages: ["Home", "Services", "Service areas", "About", "Request service", "Contact"],
    note: "For businesses that advertise, a separate landing page for each main service usually matches search ads better than a general home page.",
    faqs: [
      { q: "Can you build pages for each service?", a: "Yes. Separate service pages are easier to find in search and work better as ad landing pages." },
      { q: "Can customers request emergency service?", a: "We can highlight your emergency contact method. Whether you offer emergency service is up to you." },
    ],
    services: ["landing-page-design", "business-websites", "seo-optimization"],
  },
  {
    slug: "auto-services",
    name: "Auto Repair & Dealers",
    formType: "business",
    metaTitle: "Websites for Auto Repair Shops & Dealers | D.K.O.L",
    metaDescription: "Websites for auto repair shops, detailers and dealers: services, booking requests, inventory or catalog pages and location details.",
    h1: "Websites for Auto Repair Shops, Detailers and Dealers",
    intro: "Drivers want to know whether you work on their vehicle, what services you offer and when they can come in. We design straightforward websites with service lists, booking requests and clear directions.",
    needs: ["Services and vehicle types", "Appointment request", "Seasonal services (tires, winter checks)", "Inventory or catalog pages", "Location and hours", "Warranty and policy information"],
    pages: ["Home", "Services", "Book a service", "Inventory", "About", "Contact"],
    note: "Seasonal pages, such as tire changeovers before winter, can be published and updated each year.",
    faqs: [
      { q: "Can you display vehicle inventory?", a: "Yes, either as a catalog managed on the website or by connecting an inventory feed you already have, if it allows it." },
      { q: "Can customers book online?", a: "We can add a request form or connect your scheduling tool." },
    ],
    services: ["product-catalog", "business-websites", "landing-page-design"],
  },
  {
    slug: "fitness-studios",
    name: "Fitness Studios & Gyms",
    formType: "landing",
    metaTitle: t("Fitness Studios & Gyms"),
    metaDescription: "Websites for gyms, yoga and fitness studios: class schedules, memberships, trainer profiles, trial class sign-up and booking links.",
    h1: "Websites for Gyms, Yoga and Fitness Studios",
    intro: "A fitness website should make it easy to try a first class. We design energetic, clear websites with schedules, memberships and a simple sign-up for a trial or introductory session.",
    needs: ["Class schedule", "Membership options", "Trainer profiles", "Trial class sign-up", "Booking app connection", "Studio photos and location"],
    pages: ["Home", "Classes", "Schedule", "Memberships", "Trainers", "Contact"],
    note: "If you use a scheduling platform for classes, we embed or link it so your schedule stays in one place.",
    faqs: [
      { q: "Can the schedule update automatically?", a: "If your booking platform offers an embeddable schedule, we can place it on the website so it stays up to date." },
      { q: "Can you make a page for a promotion?", a: "Yes. A dedicated landing page works well for a seasonal promotion or an ad campaign." },
    ],
    services: ["landing-page-design", "web-design", "ecommerce-development"],
  },
  {
    slug: "retail-stores",
    name: "Retail Stores",
    formType: "ecommerce",
    metaTitle: t("Retail Stores"),
    metaDescription: "Websites and online stores for Canadian retailers: product catalog, online ordering, in-store pickup information and store details.",
    h1: "Websites and Online Stores for Retailers",
    intro: "Shoppers check online before they visit a store. We build websites that show your products, your store information and — if you want to sell online — a smooth checkout.",
    needs: ["Product catalog or online store", "Store hours and location", "Pickup or delivery information", "Promotions and new arrivals", "Newsletter sign-up with consent", "Returns and policies"],
    pages: ["Home", "Shop", "New arrivals", "Store information", "Policies", "Contact"],
    note: "If you are not ready for online checkout, a catalog with a request form can be a first step and later grow into a store.",
    faqs: [
      { q: "Can customers order online and pick up in store?", a: "Yes, if your store setup supports it. We plan the flow during the planning stage." },
      { q: "Can you collect newsletter subscribers?", a: "Yes, with separate, unticked consent as required by Canada’s anti-spam law (CASL)." },
    ],
    services: ["ecommerce-development", "product-catalog", "web-design"],
  },
  {
    slug: "cleaning-services",
    name: "Cleaning Services",
    formType: "landing",
    metaTitle: t("Cleaning Companies"),
    metaDescription: "Websites for residential and commercial cleaning companies: services, service areas, checklists and quote request forms.",
    h1: "Websites for Residential and Commercial Cleaning Companies",
    intro: "People hiring a cleaner want to know what is included, whether you cover their area and how to get a quote. A clear website with checklists and a short quote form answers that quickly.",
    needs: ["Residential and commercial services", "What is included (checklists)", "Service area", "Quote request with home or office size", "Insurance and staff screening information", "Booking or scheduling link"],
    pages: ["Home", "Residential cleaning", "Commercial cleaning", "Service areas", "Get a quote", "Contact"],
    note: "Specific checklists for each type of cleaning help customers compare and reduce back-and-forth questions.",
    faqs: [
      { q: "Can the quote form ask for the size of the home?", a: "Yes. We tailor the form fields to the information you need to prepare a quote." },
      { q: "Do I need separate pages for residential and commercial?", a: "It usually helps, because the customers and their questions are different." },
    ],
    services: ["landing-page-design", "business-websites", "seo-optimization"],
  },
  {
    slug: "landscaping",
    name: "Landscaping & Snow Removal",
    formType: "business",
    metaTitle: t("Landscaping & Snow Removal"),
    metaDescription: "Websites for landscaping, lawn care and snow removal companies: seasonal services, project galleries, service areas and quote requests.",
    h1: "Websites for Landscaping and Snow Removal Companies",
    intro: "Many Canadian landscapers switch to snow removal in winter. Your website can change with the seasons too: summer services and project galleries, then winter contracts and sign-up.",
    needs: ["Seasonal service pages", "Project gallery", "Service area", "Quote and contract request forms", "Seasonal banners", "Before-and-after photos"],
    pages: ["Home", "Landscaping", "Lawn care", "Snow removal", "Projects", "Get a quote"],
    note: "Seasonal pages can stay published all year; we simply change which service is promoted on the home page.",
    faqs: [
      { q: "Can I switch the home page between seasons myself?", a: "Yes. We can set up an easy way to change the featured season and banner." },
      { q: "Can customers sign up for winter contracts online?", a: "We can add a contract request form; the contract itself is agreed with you directly." },
    ],
    services: ["business-websites", "landing-page-design", "website-maintenance"],
  },
  {
    slug: "trucking-logistics",
    name: "Trucking & Logistics",
    formType: "business",
    metaTitle: "Websites for Trucking & Logistics Companies | D.K.O.L",
    metaDescription: "Websites for trucking, freight and logistics companies: services, coverage, driver recruitment pages and quote requests.",
    h1: "Websites for Trucking and Logistics Companies",
    intro: "Logistics websites usually serve two audiences: shippers looking for a reliable carrier and drivers looking for work. We structure the website so each audience finds its own path quickly.",
    needs: ["Freight services and equipment", "Coverage and lanes", "Shipping quote request", "Driver recruitment and application", "Safety and compliance information", "Contact for dispatch"],
    pages: ["Home", "Services", "Coverage", "Request a quote", "Careers / drivers", "Contact"],
    note: "A dedicated driver recruitment page with its own form keeps job applications separate from shipping enquiries.",
    faqs: [
      { q: "Can drivers apply through the website?", a: "Yes. We can add an application form; documents should be sent through a secure channel you choose." },
      { q: "Can you show our coverage area?", a: "Yes, as a list of regions or a simple map, depending on what is clearest." },
    ],
    services: ["business-websites", "multilingual-websites", "website-development"],
  },
  {
    slug: "non-profits",
    name: "Non-Profits & Charities",
    formType: "business",
    metaTitle: t("Non-Profits & Charities"),
    metaDescription: "Websites for non-profits and charities: mission, programs, events, volunteer sign-up and donation links. Accessible and bilingual options.",
    h1: "Websites for Non-Profits and Charities",
    intro: "A non-profit website needs to explain your mission, show your programs and make it easy to help — by donating, volunteering or attending an event. We build accessible websites your team can keep up to date.",
    needs: ["Mission and impact story", "Programs and services", "Donation button or link", "Volunteer sign-up", "Events calendar", "Annual reports and transparency"],
    pages: ["Home", "About", "Programs", "Get involved", "Events", "Donate"],
    note: "Donation processing is handled by your chosen donation platform. We connect it to the website.",
    faqs: [
      { q: "Can you connect our donation platform?", a: "Yes. We add donation buttons or embed the platform’s form, depending on what it supports." },
      { q: "Can the site be in English and French?", a: "Yes. We build bilingual websites with separate pages for each language." },
    ],
    services: ["web-design", "multilingual-websites", "website-maintenance"],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
