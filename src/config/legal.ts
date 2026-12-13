/** Update this date whenever the legal texts in messages/*.json change. */
export const legalLastUpdated = "2026-12-13";
export const legalPages = ["privacy", "terms", "accessibility", "cookies"] as const;
export type LegalPage = (typeof legalPages)[number];
