/**
 * Geographic coverage for D.K.O.L (remote web design across Canada).
 * D.K.O.L is based in Winnipeg, Manitoba and has no other offices.
 *
 * publicationStatus:
 *  - "published": page is generated, indexable and listed in the sitemap.
 *  - "draft":     no page is generated yet (not enough unique content); the city
 *                 is covered by its province page. Promote a city to "published"
 *                 only together with genuinely unique content in src/content/locations.ts.
 */
export type ServiceSlug =
  | "web-design" | "website-development" | "landing-page-design" | "ecommerce-development" | "website-redesign"
  | "business-websites" | "product-catalog" | "website-maintenance" | "seo-optimization" | "multilingual-websites";

export const ALL_SERVICES: ServiceSlug[] = [
  "web-design", "website-development", "landing-page-design", "ecommerce-development", "website-redesign",
  "business-websites", "product-catalog", "website-maintenance", "seo-optimization", "multilingual-websites",
];

export type City = {
  city: string;
  slug: string;
  publicationStatus: "published" | "draft";
};

export type Province = {
  province: string;
  provinceFr: string;
  provinceCode: "MB" | "SK" | "AB" | "BC" | "ON" | "QC" | "NS" | "NB" | "NL" | "PE" | "YT" | "NT" | "NU";
  slug: string;
  slugFr: string;
  kind: "province" | "territory";
  /** Language versions that have their own page. */
  languages: Array<"en" | "fr">;
  availableServices: ServiceSlug[];
  publicationStatus: "published" | "draft";
  cities: City[];
};

const c = (city: string, slug: string, publicationStatus: City["publicationStatus"] = "draft"): City => ({ city, slug, publicationStatus });

export const provinces: Province[] = [
  { province: "Manitoba", provinceFr: "Manitoba", provinceCode: "MB", slug: "manitoba", slugFr: "manitoba", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Winnipeg", "winnipeg", "published"), c("Brandon", "brandon"), c("Steinbach", "steinbach"), c("Winkler", "winkler"), c("Thompson", "thompson"), c("Portage la Prairie", "portage-la-prairie"), c("Selkirk", "selkirk")] },
  { province: "Ontario", provinceFr: "Ontario", provinceCode: "ON", slug: "ontario", slugFr: "ontario", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Toronto", "toronto"), c("Ottawa", "ottawa"), c("Mississauga", "mississauga"), c("Brampton", "brampton"), c("Hamilton", "hamilton"), c("London", "london"), c("Vaughan", "vaughan"), c("Markham", "markham"), c("Kitchener", "kitchener"), c("Waterloo", "waterloo"), c("Windsor", "windsor"), c("Richmond Hill", "richmond-hill"), c("Oakville", "oakville"), c("Burlington", "burlington"), c("Barrie", "barrie"), c("Oshawa", "oshawa"), c("Kingston", "kingston")] },
  { province: "British Columbia", provinceFr: "Colombie-Britannique", provinceCode: "BC", slug: "british-columbia", slugFr: "colombie-britannique", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Vancouver", "vancouver"), c("Surrey", "surrey"), c("Burnaby", "burnaby"), c("Richmond", "richmond"), c("Victoria", "victoria"), c("Kelowna", "kelowna"), c("Abbotsford", "abbotsford"), c("Coquitlam", "coquitlam"), c("Langley", "langley"), c("Nanaimo", "nanaimo"), c("Kamloops", "kamloops")] },
  { province: "Alberta", provinceFr: "Alberta", provinceCode: "AB", slug: "alberta", slugFr: "alberta", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Calgary", "calgary"), c("Edmonton", "edmonton"), c("Red Deer", "red-deer"), c("Lethbridge", "lethbridge"), c("Medicine Hat", "medicine-hat"), c("Airdrie", "airdrie"), c("Grande Prairie", "grande-prairie"), c("Fort McMurray", "fort-mcmurray")] },
  { province: "Saskatchewan", provinceFr: "Saskatchewan", provinceCode: "SK", slug: "saskatchewan", slugFr: "saskatchewan", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Saskatoon", "saskatoon"), c("Regina", "regina"), c("Prince Albert", "prince-albert"), c("Moose Jaw", "moose-jaw"), c("Swift Current", "swift-current"), c("Yorkton", "yorkton")] },
  { province: "Quebec", provinceFr: "Québec", provinceCode: "QC", slug: "quebec", slugFr: "quebec", kind: "province", languages: ["en", "fr"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Montreal", "montreal"), c("Quebec City", "quebec-city"), c("Laval", "laval"), c("Gatineau", "gatineau"), c("Longueuil", "longueuil"), c("Sherbrooke", "sherbrooke"), c("Trois-Rivières", "trois-rivieres")] },
  { province: "Nova Scotia", provinceFr: "Nouvelle-Écosse", provinceCode: "NS", slug: "nova-scotia", slugFr: "nouvelle-ecosse", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Halifax", "halifax"), c("Dartmouth", "dartmouth"), c("Sydney", "sydney"), c("Truro", "truro")] },
  { province: "New Brunswick", provinceFr: "Nouveau-Brunswick", provinceCode: "NB", slug: "new-brunswick", slugFr: "nouveau-brunswick", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Moncton", "moncton"), c("Fredericton", "fredericton"), c("Saint John", "saint-john"), c("Dieppe", "dieppe")] },
  { province: "Newfoundland and Labrador", provinceFr: "Terre-Neuve-et-Labrador", provinceCode: "NL", slug: "newfoundland-and-labrador", slugFr: "terre-neuve-et-labrador", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("St. John's", "st-johns"), c("Mount Pearl", "mount-pearl"), c("Corner Brook", "corner-brook")] },
  { province: "Prince Edward Island", provinceFr: "Île-du-Prince-Édouard", provinceCode: "PE", slug: "prince-edward-island", slugFr: "ile-du-prince-edouard", kind: "province", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Charlottetown", "charlottetown"), c("Summerside", "summerside")] },
  { province: "Yukon", provinceFr: "Yukon", provinceCode: "YT", slug: "yukon", slugFr: "yukon", kind: "territory", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Whitehorse", "whitehorse")] },
  { province: "Northwest Territories", provinceFr: "Territoires du Nord-Ouest", provinceCode: "NT", slug: "northwest-territories", slugFr: "territoires-du-nord-ouest", kind: "territory", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Yellowknife", "yellowknife")] },
  { province: "Nunavut", provinceFr: "Nunavut", provinceCode: "NU", slug: "nunavut", slugFr: "nunavut", kind: "territory", languages: ["en"], availableServices: ALL_SERVICES, publicationStatus: "published",
    cities: [c("Iqaluit", "iqaluit")] },
];

export const provinceCodes = provinces.map((p) => p.provinceCode);
export type ProvinceCode = Province["provinceCode"];

export function provinceBySlug(slug: string) {
  return provinces.find((p) => p.slug === slug && p.publicationStatus === "published");
}

export function publishedCities() {
  return provinces.flatMap((p) => p.cities.filter((ct) => ct.publicationStatus === "published").map((ct) => ({ province: p, city: ct })));
}
