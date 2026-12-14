export const sectionIds = {
  home: "home",
  services: "services",
  portfolio: "portfolio",
  about: "about",
  process: "process",
  pricing: "pricing",
  quiz: "estimate",
  faq: "faq",
  contact: "contact",
} as const;

export const navItems = [
  { key: "home", id: sectionIds.home },
  { key: "portfolio", id: sectionIds.portfolio },
  { key: "services", id: sectionIds.services },
  { key: "about", id: sectionIds.about },
  { key: "process", id: sectionIds.process },
  { key: "faq", id: sectionIds.faq },
  { key: "contact", id: sectionIds.contact },
] as const;
