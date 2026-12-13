"use client";

import { ArrowUpRight } from "lucide-react";
import type { ServiceType } from "@/config/pricing";
import { orderService } from "@/lib/events";
import { buttonClass } from "@/components/ui/button-styles";

export function PricingButton({ type, label, featured }: { type: ServiceType; label: string; featured?: boolean }) {
  return (
    <button type="button" data-track="click_get_quote" data-track-location="pricing" data-track-service={type} onClick={() => orderService(type)} className={buttonClass(featured ? "primary" : "ghost", "md", "w-full")}>
      {label}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
    </button>
  );
}
