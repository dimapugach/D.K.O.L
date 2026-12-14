import { siteConfig } from "@/config/site";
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

function hostVariants(host: string) {
  const bare = host.replace(/^www\./, "");
  return [bare, `www.${bare}`];
}

/** Browser requests must come from this site: its own host, the configured domain (with or without www) or a Vercel URL of it. */
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients; other checks still apply
  try {
    const o = new URL(origin).host.toLowerCase();
    const allowed = new Set<string>();
    for (const h of [req.headers.get("x-forwarded-host"), req.headers.get("host"), new URL(siteConfig.url).host]) {
      if (h) for (const v of hostVariants(h.toLowerCase())) allowed.add(v);
    }
    if (allowed.has(o) || /^d-k-o-l[a-z0-9-]*\.vercel\.app$/.test(o)) return true;
    console.warn("[contact] rejected origin:", o);
    return false;
  } catch {
    return false;
  }
}

const SOURCE_LABEL: Record<LeadRequest["source"], string> = {
  contact: "Contact form",
  quiz: "Project calculator",
  audit: "Free website review",
  message: "Chat message",
};

export function newLeadId(now = new Date()) {
  const d = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(3)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `DKOL-${d}-${rnd}`;
}

function attributionRows(lead: LeadRequest): Array<[string, string]> {
  const rows: Array<[string, string]> = [];
  const a = lead.attribution;
  const fmt = (t: Record<string, unknown> | undefined) =>
    t
      ? Object.entries(t)
          .filter(([k, v]) => k !== "at" && typeof v === "string" && v)
          .map(([k, v]) => `${k}=${v}`)
          .join(" · ")
      : "";
  const last = fmt(a?.last as Record<string, unknown> | undefined);
  const first = fmt(a?.first as Record<string, unknown> | undefined);
  const L = (a?.last ?? {}) as Record<string, string | number | undefined>;
  const src = L.utm_source ?? (L.gclid || L.gbraid || L.wbraid ? "google (click id)" : L.referrer ? `referral: ${L.referrer}` : "direct / organic");
  rows.push(["Marketing source", String(src)]);
  if (L.utm_medium) rows.push(["Medium", String(L.utm_medium)]);
  const campaign = L.utm_campaign ?? L.vt_campaign ?? L.campaignid;
  if (campaign) rows.push(["Campaign", String(campaign)]);
  const kw = L.utm_term ?? L.keyword ?? L.vt_keyword;
  if (kw) rows.push(["Keyword", String(kw)]);
  if (L.landing_page) rows.push(["Landing page", String(L.landing_page)]);
  if (last) rows.push(["Last touch", last]);
  if (first && first !== last) rows.push(["First touch", first]);
  return rows;
}

function buildMail(lead: LeadRequest, leadId: string, flags: string[] = []) {
  const rows: Array<[string, string]> = [["Lead ID", leadId], ["Lead status", "New"], ["Date", new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC"]];
  let province = "";
  if (lead.source === "contact") {
    const d = lead.data;
    province = d.province || "";
    rows.push(["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Service", d.type]);
    if (d.budget) rows.push(["Budget", d.budget]);
    rows.push(["Project description", d.message]);
  } else if (lead.source === "quiz") {
    const d = lead.data;
    const a = lead.answers;
    rows.push(
      ["Name", d.name],
      ["Phone", d.phone],
      ["Email", d.email || "—"],
      ["Service", a.type],
      ["Pages", a.pages],
      ["Features", a.features.length ? a.features.join(", ") : "—"],
      ["Launch", a.timeline],
    );
    if (d.comment) rows.push(["Comment", d.comment]);
  } else if (lead.source === "message") {
    const d = lead.data;
    rows.push(["Name", d.name], ["Email", d.email], ["Phone", d.phone || "—"], ["Message", d.message]);
  } else {
    const d = lead.data;
    province = d.province || "";
    rows.push(["Name", d.name], ["Email", d.email], ["Phone", d.phone || "—"], ["Website to review", d.url], ["Business type", d.businessType], ["Main concern", d.concern]);
    if (d.details) rows.push(["Details", d.details]);
  }
  rows.push(["Province", province || "—"], ["Language", lead.locale], ["Form", `${SOURCE_LABEL[lead.source]}${lead.formId ? ` (${lead.formId})` : ""}`]);
  if (lead.page) rows.push(["Page", lead.page]);
  if (lead.variant) rows.push(["A/B variant", lead.variant.toUpperCase()]);
  const optIn = "marketingOptIn" in lead.data && lead.data.marketingOptIn === true;
  rows.push(["Marketing emails (CASL)", optIn ? `Express consent given ${new Date().toISOString()}` : "No consent — do not send marketing"]);
  rows.push(...attributionRows(lead));

  const name = lead.data.name.replace(/[\r\n]+/g, " ").slice(0, 60);
  const kind = lead.source === "quiz" ? "estimate" : lead.source === "audit" ? "website review" : lead.source === "message" ? "chat message" : "website";
  if (flags.length) rows.push(["Spam check", `Possible spam: ${flags.join("; ")}`]);
  const subject = `${flags.length ? "[Possible spam] " : ""}[${leadId}] New ${kind} request — ${name}`;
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

// Duplicate-submission guard: identical requests within 10 minutes are not re-sent.
const recent = new Map<string, { at: number; leadId: string }>();
const DEDUPE_MS = 10 * 60 * 1000;
function fingerprint(lead: LeadRequest) {
  const d = lead.data as Record<string, unknown>;
  return [lead.source, d.email, d.phone, d.message ?? d.comment ?? d.url ?? ""].map((x) => String(x ?? "").toLowerCase().trim()).join("|");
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
    }
    return json({ ok: false, error: "validation", fields }, 422);
  }

  const lead = parsed.data;
  // Soft checks: a real visitor can trip these (browser autofill filling the hidden field,
  // a phone clock that is off), so the lead is still delivered, marked as possible spam.
  const elapsed = Date.now() - lead.startedAt;
  const flags: string[] = [];
  if (lead.website) flags.push("hidden field filled");
  if (elapsed < MIN_FILL_MS) flags.push(`sent ${Math.round(elapsed / 1000)}s after opening`);
  if (elapsed > MAX_FILL_MS) flags.push("form open for over a day");
  if (flags.length) console.warn("[contact] flagged:", flags.join("; "));

  // Reject obvious link spam in free-text fields.
  const freeText =
    lead.source === "contact" || lead.source === "message"
      ? lead.data.message
      : lead.source === "quiz"
        ? (lead.data.comment ?? "")
        : (lead.data.details ?? "");
  if ((freeText.match(/https?:\/\//gi) ?? []).length > 3) {
    console.warn("[contact] rejected: too many links");
    return json({ ok: false, error: "spam" }, 400);
  }

  if (!mailTransport()) return json({ ok: false, error: "not_configured" }, 503);

  const fp = fingerprint(lead);
  const now = Date.now();
  for (const [k, v] of recent) if (now - v.at > DEDUPE_MS) recent.delete(k);
  const dup = recent.get(fp);
  if (dup) return json({ ok: true, leadId: dup.leadId }, 200); // already delivered

  try {
    const leadId = newLeadId();
    await sendMail(buildMail(lead, leadId, flags));
    recent.set(fp, { at: now, leadId });
    return json({ ok: true, leadId }, 200);
  } catch (err) {
    if (err instanceof MailNotConfiguredError) return json({ ok: false, error: "not_configured" }, 503);
    const e = err as { code?: string; responseCode?: number; message?: string };
    console.error("[contact] send failed:", e?.code ?? "", e?.responseCode ?? "", e?.message ?? err);
    return json({ ok: false, error: "server" }, 502);
  }
}

export function GET() {
  return NextResponse.json({ ok: false }, { status: 405, headers: { Allow: "POST" } });
}
