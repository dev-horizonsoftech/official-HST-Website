"use server";

import { careers } from "@/content/careers";
import { deliverSubmission } from "@/lib/forms/deliver";
import { echoValues, resolveErrors } from "@/lib/forms/messages";
import { applicationFields, parseApplication, readFormData, type ApplicationField } from "@/lib/forms/schemas";
import type { FormState } from "@/lib/forms/state";

/** Text fields echoed back after a round trip (a file input cannot be refilled). */
const echoFields = applicationFields.filter((field) => field !== "resume");

/**
 * Careers application action (useActionState). The resume is validated for
 * type and size on the server and never stored; delivery gets its metadata.
 * Success is reported only when delivery succeeded.
 */
export async function submitApplication(
  _previous: FormState<ApplicationField>,
  formData: FormData,
): Promise<FormState<ApplicationField>> {
  const raw = readFormData(formData, [...applicationFields, "website", "elapsedMs"]);
  const values = echoValues(raw, echoFields);
  const parsed = parseApplication(raw);

  if (!parsed.ok) {
    if (parsed.spam) return { status: "error", errors: {}, values };
    return { status: "invalid", errors: resolveErrors(parsed.errors, careers.apply.fields), values };
  }

  const delivery = await deliverSubmission("application", parsed.data);
  if (delivery.ok) return { status: "success", errors: {}, values: {} };
  return { status: delivery.reason === "not_configured" ? "not_configured" : "error", errors: {}, values };
}
