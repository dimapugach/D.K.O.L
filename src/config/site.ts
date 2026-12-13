/**
 * ─────────────────────────────────────────────────────────────
 *  D.K.O.L — single company configuration file
 * ─────────────────────────────────────────────────────────────
 *  Contact details come from environment variables (see .env.example)
 *  so they can be changed on Vercel without touching code.
 *  Leave a contact value empty and the site simply hides it.
 */

const clean = (v: string | undefined) => (v ?? "").trim();

export const siteConfig = {
  name: "D.K.O.L",
  tagline: "Web Development & Digital Solutions",
  /** Production domain, no trailing slash. e.g. https://dkol.com */
  url: clean(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/$/, "") || "http://localhost:3000",
  contact: {
    /** International format, digits only, e.g. 972501234567 */
    whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
    /** Display phone, e.g. +972 50 123 4567 */
    phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "dkoldigital@gmail.com",
  },
  /** Business location and hours (shown in Contact, Footer and Schema.org). */
  location: {
    city: "Winnipeg",
    region: "MB",
    country: "CA",
  },
  /** Schema.org opening hours: every day 08:00–18:00. */
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "18:00" },
  social: {
    instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },
} as const;

export function whatsappLink(message: string): string {
  const base = siteConfig.contact.whatsapp
    ? `https://wa.me/${siteConfig.contact.whatsapp}`
    : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
