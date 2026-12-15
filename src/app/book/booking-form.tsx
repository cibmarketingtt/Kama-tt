"use client";

import { useSearchParams } from "next/navigation";
import { LeadForm } from "@/components/lead-form";
import { LEAD_TYPES, type LeadType } from "@/lib/lead-schema";
import { getVehicle } from "@/lib/vehicles";

/** Reads ?type= and ?model= so any CTA can deep-link into a pre-filled form. */
export function BookingForm() {
  const sp = useSearchParams();
  const t = sp.get("type");
  const m = sp.get("model") ?? "";
  const type: LeadType = LEAD_TYPES.includes(t as LeadType) ? (t as LeadType) : "test_drive";
  const model = getVehicle(m) ? m : "";
  // key re-mounts the form when the query changes (e.g. header link while on this page)
  return <LeadForm key={`${type}-${model}`} defaultType={type} defaultModel={model} />;
}
