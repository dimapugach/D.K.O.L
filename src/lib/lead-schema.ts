import { z } from "zod";
import { serviceTypes } from "@/config/pricing";
import { provinceCodes } from "@/data/canada-locations";
import { ATTR_KEYS } from "@/lib/attribution-keys";

// Avoid zod's `new Function` feature probe, which a strict CSP reports.
z.config({ jitless: true });

/**
 * Shared validation for the contact form and the project calculator.
 * Error messages are translation keys from the `errors` namespace.
 */
const phoneRegex = /^[+()\-.\s\d]{7,22}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "required").min(2, "nameShort").max(80, "tooLong"),
  phone: z
    .string()
    .trim()
    .min(1, "required")
    .refine((v) => phoneRegex.test(v) && v.replace(/\D/g, "").length >= 7, "phone"),
  email: z.string().trim().min(1, "required").max(120, "tooLong").pipe(z.email("email")),
  type: z.enum(serviceTypes, { message: "type" }),
  budget: z.string().trim().max(80, "tooLong").optional().or(z.literal("")),
  message: z.string().trim().min(10, "messageShort").max(3000, "tooLong"),
  province: z.enum([...provinceCodes, "OUT"]).optional().or(z.literal("")),
  marketingOptIn: z.boolean().optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const quizContactSchema = z.object({
  name: z.string().trim().min(1, "required").min(2, "nameShort").max(80, "tooLong"),
  phone: z
    .string()
    .trim()
    .min(1, "required")
    .refine((v) => phoneRegex.test(v) && v.replace(/\D/g, "").length >= 7, "phone"),
  email: z
    .string()
    .trim()
    .max(120, "tooLong")
    .refine((v) => v === "" || z.email().safeParse(v).success, "email"),
  comment: z.string().trim().max(2000, "tooLong").optional().or(z.literal("")),
});

export type QuizContactValues = z.infer<typeof quizContactSchema>;

export const quizAnswersSchema = z.object({
  type: z.enum(["landing", "business", "ecommerce", "catalog", "redesign", "unsure"]),
  pages: z.enum(["1", "2-5", "6-10", "10+", "consult"]),
  features: z
    .array(z.enum(["multilang", "payments", "whatsapp", "booking", "catalog", "account", "seo", "admin"]))
    .max(8),
  timeline: z.enum(["asap", "month", "quarter", "flexible"]),
});

export type QuizAnswers = z.infer<typeof quizAnswersSchema>;

/** Short message from the floating chat window. */
export const messageSchema = z.object({
  name: z.string().trim().min(1, "required").min(2, "nameShort").max(80, "tooLong"),
  email: z.string().trim().min(1, "required").max(120, "tooLong").pipe(z.email("email")),
  phone: z
    .string()
    .trim()
    .max(22, "tooLong")
    .refine((v) => v === "" || (phoneRegex.test(v) && v.replace(/\D/g, "").length >= 7), "phone")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(1, "required").min(2, "nameShort").max(2000, "tooLong"),
});

export type MessageValues = z.infer<typeof messageSchema>;

/** Free website review request. */
export const auditSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "required")
    .max(200, "tooLong")
    .refine((v) => /^(https?:\/\/)?([\p{L}\p{N}-]+\.)+[\p{L}]{2,}(\/\S*)?$/u.test(v), "url"),
  name: z.string().trim().min(1, "required").min(2, "nameShort").max(80, "tooLong"),
  email: z.string().trim().min(1, "required").max(120, "tooLong").pipe(z.email("email")),
  phone: z
    .string()
    .trim()
    .max(22, "tooLong")
    .refine((v) => v === "" || (phoneRegex.test(v) && v.replace(/\D/g, "").length >= 7), "phone")
    .optional()
    .or(z.literal("")),
  province: z.enum([...provinceCodes, "OUT"]).optional().or(z.literal("")),
  businessType: z.string().trim().min(1, "required").max(80, "tooLong"),
  concern: z.enum(["speed", "leads", "seo", "design", "mobile", "other"], { message: "required" }),
  details: z.string().trim().max(2000, "tooLong").optional().or(z.literal("")),
  marketingOptIn: z.boolean().optional(),
});

export type AuditValues = z.infer<typeof auditSchema>;

const attrValue = z.string().max(150).regex(/^[\p{L}\p{N} _.,:;+\-|/{}()[\]~@%'&!?=]+$/u);
const touchSchema = z
  .object({
    ...Object.fromEntries(ATTR_KEYS.map((k) => [k, attrValue.optional()])),
    landing_page: z.string().max(200).regex(/^\/[\w\-/.%]*$/),
    referrer: z.string().max(100).regex(/^[\w.-]+(:\d+)?$/).optional(),
    at: z.number().int().positive(),
  })
  .strip();

export const attributionSchema = z.object({ first: touchSchema.optional(), last: touchSchema.optional() }).optional();

/** Anti-spam + context metadata sent with every submission. */
export const antiSpamSchema = z.object({
  website: z.string().max(500).optional(), // honeypot; a filled value flags the lead, see the API route
  startedAt: z.number().int().positive(),
  locale: z.enum(["en", "fr", "ru", "he"]),
  formId: z.string().regex(/^[a-z0-9_-]{2,60}$/).optional(),
  page: z.string().max(200).regex(/^\/[\w\-/.%]*$/).optional(),
  variant: z.enum(["a", "b", "c"]).optional(),
  attribution: attributionSchema,
});

export const leadRequestSchema = z.discriminatedUnion("source", [
  antiSpamSchema.extend({ source: z.literal("contact"), data: contactSchema }),
  antiSpamSchema.extend({
    source: z.literal("quiz"),
    data: quizContactSchema,
    answers: quizAnswersSchema,
  }),
  antiSpamSchema.extend({ source: z.literal("audit"), data: auditSchema }),
  antiSpamSchema.extend({ source: z.literal("message"), data: messageSchema }),
]);

export type LeadRequest = z.infer<typeof leadRequestSchema>;

export type LeadErrorCode =
  | "validation"
  | "spam"
  | "rate_limited"
  | "not_configured"
  | "server";

export type LeadResponse =
  | { ok: true; leadId: string }
  | { ok: false; error: LeadErrorCode; fields?: Record<string, string> };
