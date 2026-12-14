import "server-only";
import { Resend } from "resend";
import nodemailer from "nodemailer";

export type Mail = {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

export class MailNotConfiguredError extends Error {}

function env(name: string) {
  return (process.env[name] ?? "").trim();
}

/** Which transport is configured: Resend takes priority over SMTP. */
export function mailTransport(): "resend" | "smtp" | null {
  if (!env("CONTACT_TO_EMAIL")) return null;
  if (env("RESEND_API_KEY") && env("CONTACT_FROM_EMAIL")) return "resend";
  if (env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASS")) return "smtp";
  return null;
}

/**
 * Sends the email and resolves only after the provider accepted it.
 * Throws on any failure so the API never reports a false success.
 */
export async function sendMail(mail: Mail): Promise<void> {
  const transport = mailTransport();
  const to = env("CONTACT_TO_EMAIL").split(",").map((s) => s.trim()).filter(Boolean);

  if (transport === "resend") {
    const resend = new Resend(env("RESEND_API_KEY"));
    const { error } = await resend.emails.send({
      from: env("CONTACT_FROM_EMAIL"),
      to,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      replyTo: mail.replyTo,
    });
    if (error) throw new Error(`Resend error: ${error.name}: ${error.message}`);
    return;
  }

  if (transport === "smtp") {
    const port = Number(env("SMTP_PORT") || 587);
    const transporter = nodemailer.createTransport({
      host: env("SMTP_HOST"),
      port,
      secure: env("SMTP_SECURE") ? env("SMTP_SECURE") === "true" : port === 465,
      // Google shows app passwords in groups of four; the spaces are not part of the password.
      auth: { user: env("SMTP_USER"), pass: env("SMTP_PASS").replace(/\s+/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const info = await transporter.sendMail({
      from: env("CONTACT_FROM_EMAIL") || env("SMTP_USER"),
      to,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      replyTo: mail.replyTo,
    });
    if (!info.accepted || info.accepted.length === 0) throw new Error("SMTP: no recipients accepted");
    return;
  }

  throw new MailNotConfiguredError("No mail transport configured");
}
