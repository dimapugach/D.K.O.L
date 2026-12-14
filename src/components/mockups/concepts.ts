export const allConceptIds = ["restaurant", "cafe", "realestate", "residences", "beauty", "construction", "fashion", "medical"] as const;
export type ConceptId = (typeof allConceptIds)[number];

/** Concepts shown in the portfolio grid ("restaurant" and "realestate" are only used in the hero visual). */
export const conceptIds = ["cafe", "residences", "beauty", "construction", "fashion", "medical"] as const satisfies readonly ConceptId[];
export type PortfolioConceptId = (typeof conceptIds)[number];

/** Concepts shown as a ready-made picture (laptop + phone) instead of a live mock. */
export const conceptImages: Partial<Record<PortfolioConceptId, { src: string; w: number; h: number; bg: string; mobile?: string }>> = {
  cafe: { src: "/portfolio/cafe-concept.webp", w: 714, h: 546, bg: "#0c0b0a", mobile: "/portfolio/cafe-mobile.webp" },
  residences: { src: "/portfolio/residences-concept.webp", w: 920, h: 690, bg: "#1d1d1d", mobile: "/portfolio/residences-mobile.webp" },
  fashion: { src: "/portfolio/shop-concept.webp", w: 1165, h: 1045, bg: "#f1eff8" },
  medical: { src: "/portfolio/medical-concept.webp", w: 944, h: 704, bg: "#1f8c96", mobile: "/portfolio/medical-mobile.webp" },
};

export const conceptFilter: Record<ConceptId, string> = {
  restaurant: "food",
  cafe: "food",
  realestate: "realestate",
  residences: "realestate",
  beauty: "beauty",
  construction: "construction",
  fashion: "fashion",
  medical: "medical",
};

/** Which contact-form type "Order a similar website" preselects. */
export const conceptServiceType = {
  restaurant: "business",
  cafe: "business",
  realestate: "catalog",
  residences: "catalog",
  beauty: "business",
  construction: "business",
  fashion: "ecommerce",
  medical: "business",
} as const;

export type Theme = {
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  accentFg: string;
  card: string;
  line: string;
  serif?: boolean;
};

export const themes: Record<ConceptId, Theme> = {
  restaurant: { bg: "#17110d", fg: "#f6ede3", muted: "#bfae9c", accent: "#e8a54b", accentFg: "#1a120b", card: "#241a13", line: "#3a2b20", serif: true },
  cafe: { bg: "#f3ebdd", fg: "#2e2119", muted: "#7a6553", accent: "#c4532f", accentFg: "#ffffff", card: "#fbf6ec", line: "#e3d5bf" },
  realestate: { bg: "#f6f4ef", fg: "#17213a", muted: "#5d6578", accent: "#1f3a68", accentFg: "#ffffff", card: "#ffffff", line: "#e4e0d6" },
  residences: { bg: "#f4f3f0", fg: "#111111", muted: "#6e6e6e", accent: "#111111", accentFg: "#ffffff", card: "#ebe9e4", line: "#dcdad4" },
  beauty: { bg: "#0f0b08", fg: "#f6ece0", muted: "#bba98f", accent: "#d6a95a", accentFg: "#21160c", card: "#17110c", line: "#3a2c1f", serif: true },
  construction: { bg: "#f7f9fd", fg: "#0b1020", muted: "#667085", accent: "#2563ff", accentFg: "#ffffff", card: "#ffffff", line: "#e6eaf2" },
  fashion: { bg: "#ffffff", fg: "#111111", muted: "#6b6b6b", accent: "#d2401c", accentFg: "#ffffff", card: "#f3f1ee", line: "#ececec" },
  medical: { bg: "#f2f9f8", fg: "#0f2a2a", muted: "#4f6b6a", accent: "#0f766e", accentFg: "#ffffff", card: "#ffffff", line: "#d8ecea" },
};
