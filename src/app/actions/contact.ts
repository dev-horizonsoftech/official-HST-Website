"use server";

import { contact } from "@/content/contact";
import { deliverSubmission } from "@/lib/forms/deliver";
import { echoValues, resolveErrors } from "@/lib/forms/messages";
import { contactFields, parseContact, readFormData, type ContactField } from "@/lib/forms/schemas";
import type { FormState } from "@/lib/forms/state";

/**
 * Contact form action (useActionState). Validates, runs the spam checks, then
 * hands off to deliverSubmission. Success is reported only when delivery
 * succeeded; until a route is wired it returns `not_configured`.
 */
export async function submitContact(
  _previous: FormState<ContactField>,
  formData: FormData,
): Promise<FormState<ContactField>> {
  const raw = readFormData(formData, [...contactFields, "website", "elapsedMs"]);
  const values = echoValues(raw, contactFields);
  const parsed = parseContact(raw);

  if (!parsed.ok) {
    if (parsed.spam) return { status: "error", errors: {}, values };
    return { status: "invalid", errors: resolveErrors(parsed.errors, contact.form.fields), values };
  }

  const delivery = await deliverSubmission("contact", parsed.data);
  if (delivery.ok) return { status: "success", errors: {}, values: {} };
  return { status: delivery.reason === "not_configured" ? "not_configured" : "error", errors: {}, values };
}
