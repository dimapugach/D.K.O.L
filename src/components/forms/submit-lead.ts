"use client";

import type { LeadResponse } from "@/lib/lead-schema";

export type SubmitResult = LeadResponse | { ok: false; error: "network"; fields?: undefined };

export async function submitLead(payload: unknown): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as LeadResponse | null;
    if (res.ok && data?.ok === true) return { ok: true };
    if (data && data.ok === false) return data;
    return { ok: false, error: "server" };
  } catch {
    return { ok: false, error: "network" };
  }
}
