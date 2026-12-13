import { NextResponse, type NextRequest } from "next/server";
import { leadRequestSchema, type LeadRequest, type LeadResponse } from "@/lib/lead-schema";
import { rateLimit } from "@/lib/server/rate-limit";
import { MailNotConfiguredError, mailTransport, sendMail } from "@/lib/server/mailer";

const MAX_BODY_BYTES = 16_000;
const MIN_FILL_MS = 2_500; // humans need at least a few seconds
const MAX_FILL_MS = 1000 * 60 * 60 * 24; // stale forms are rejected

function json(body: LeadResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients; other checks still apply
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function buildMail(lead: LeadRequest) {
  const rows: Array<[string, string]> = [];
  if (lead.source === "contact") {
    const d = lead.data;
    rows.push(["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Website type", d.type]);
    if (d.budget) rows.push(["Budget", d.budget]);
    rows.push(["Project description", d.message]);
  } else {
    const d = lead.data;
    const a = lead.answers;
    rows.push(
      ["Name", d.name],
      ["Phone", d.phone],
      ["Email", d.email || "—"],
      ["Website type", a.type],
      ["Pages", a.pages],
      ["Features", a.features.length ? a.features.join(", ") : "—"],
      ["Launch", a.timeline],
    );
    if (d.comment) rows.push(["Comment", d.comment]);
  }
  rows.push(["Language", lead.locale], ["Source", lead.source === "quiz" ? "Project calculator" : "Contact form"]);

  const name = lead.data.name.replace(/[\r\n]+/g, " ").slice(0, 60);
  const subject = `New ${lead.source === "quiz" ? "estimate" : "website"} request — ${name}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
<h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;color:#555;white-space:nowrap"><b>${escapeHtml(k)}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table></div>`;
  const replyTo = lead.data.email || undefined;
  return { subject, text, html, replyTo };
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ ok: false, error: "spam" }, 403);

  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_BODY_BYTES) return json({ ok: false, error: "validation" }, 413);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (!rateLimit(ip)) return json({ ok: false, error: "rate_limited" }, 429);

  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return json({ ok: false, error: "validation" }, 413);
    raw = JSON.parse(text);
  } catch {
    return json({ ok: false, error: "validation" }, 400);
  }

  const parsed = leadRequestSchema.safeParse(raw);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      if (issue.path[0] === "data" && typeof issue.path[1] === "string") {
        fields[issue.path[1]] ??= issue.message;
      }
      if (issue.path[0] === "website") return json({ ok: false, error: "spam" }, 400);
    }
    return json({ ok: false, error: "validation", fields }, 422);
  }

  const lead = parsed.data;
  const elapsed = Date.now() - lead.startedAt;
  if (elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) return json({ ok: false, error: "spam" }, 400);

  // Reject obvious link spam in free-text fields.
  const freeText = lead.source === "contact" ? lead.data.message : (lead.data.comment ?? "");
  if ((freeText.match(/https?:\/\//gi) ?? []).length > 3) return json({ ok: false, error: "spam" }, 400);

  if (!mailTransport()) return json({ ok: false, error: "not_configured" }, 503);

  try {
    await sendMail(buildMail(lead));
    return json({ ok: true }, 200);
  } catch (err) {
    if (err instanceof MailNotConfiguredError) return json({ ok: false, error: "not_configured" }, 503);
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return json({ ok: false, error: "server" }, 502);
  }
}

export function GET() {
  return NextResponse.json({ ok: false }, { status: 405, headers: { Allow: "POST" } });
}
