/**
 * ─────────────────────────────────────────────────────────────
 *  Pricing configuration
 * ─────────────────────────────────────────────────────────────
 *  While `price` is null the card shows "Request a Quote".
 *  To publish a starting price, set e.g.:
 *     price: { amount: 2500, currency: "ILS" }
 *  The card will then show "from ₪2,500" in the visitor's language.
 */

export type PlanId = "starter" | "business" | "premium";

export type Plan = {
  id: PlanId;
  /** Which service type is preselected in the contact form */
  serviceType: ServiceType;
  featured?: boolean;
  price: { amount: number; currency: string } | null;
};

export const plans: Plan[] = [
  { id: "starter", serviceType: "landing", price: null },
  { id: "business", serviceType: "business", featured: true, price: null },
  { id: "premium", serviceType: "ecommerce", price: null },
];

export const serviceTypes = [
  "landing",
  "business",
  "ecommerce",
  "catalog",
  "redesign",
  "support",
  "unsure",
] as const;

export type ServiceType = (typeof serviceTypes)[number];
