"use client";

import type { LeadResponse } from "@/lib/lead-schema";
import { currentAttribution } from "@/lib/attribution";

export type SubmitResult = LeadResponse | { ok: false; error: "network"; fields?: undefined };

export async function submitLead(payload: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const variant = document.querySelector<HTMLElement>("[data-ab-variant]")?.dataset.abVariant;
    payload = {
      ...payload,
      page: location.pathname.slice(0, 200),
      attribution: currentAttribution(),
      ...(variant ? { variant } : {}),
    };
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as LeadResponse | null;
    if (res.ok && data?.ok === true) return { ok: true, leadId: data.leadId };
    if (data && data.ok === false) return data;
    return { ok: false, error: "server" };
  } catch {
    return { ok: false, error: "network" };
  }
}
