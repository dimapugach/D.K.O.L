import { z } from "zod";
import { serviceTypes } from "@/config/pricing";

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

/** Anti-spam metadata sent with every submission. */
export const antiSpamSchema = z.object({
  website: z.string().max(0).optional().or(z.literal("")), // honeypot, must stay empty
  startedAt: z.number().int().positive(),
  locale: z.enum(["en", "ru", "he"]),
});

export const leadRequestSchema = z.discriminatedUnion("source", [
  antiSpamSchema.extend({ source: z.literal("contact"), data: contactSchema }),
  antiSpamSchema.extend({
    source: z.literal("quiz"),
    data: quizContactSchema,
    answers: quizAnswersSchema,
  }),
]);

export type LeadRequest = z.infer<typeof leadRequestSchema>;

export type LeadErrorCode =
  | "validation"
  | "spam"
  | "rate_limited"
  | "not_configured"
  | "server";

export type LeadResponse =
  | { ok: true }
  | { ok: false; error: LeadErrorCode; fields?: Record<string, string> };
