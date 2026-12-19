"use server";

import { z } from "zod";
import { footerExtras } from "@/content/footerExtras";
import type { FormState } from "@/lib/forms/state";

export type JobAlertsField = "email";

const schema = z.object({ email: z.string().trim().min(1, "required").max(254, "invalid").email("invalid") });

/**
 * Job alerts by email (footer). Validates only: there is no alert service yet, so a
 * valid address returns `not_configured`, stores nothing and sends nothing.
 */
export async function subscribeJobAlerts(
  _previous: FormState<JobAlertsField>,
  formData: FormData,
): Promise<FormState<JobAlertsField>> {
  const raw = { email: String(formData.get("email") ?? "") };
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const code = parsed.error.issues[0]?.message === "required" ? "required" : "invalid";
    return { status: "invalid", errors: { email: footerExtras.jobAlerts.errors[code] }, values: raw };
  }
  return { status: "not_configured", errors: {}, values: raw };
}
