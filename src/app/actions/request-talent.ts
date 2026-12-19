"use server";

import { requestTalentForm } from "@/content/hireTalent";
import { deliverSubmission } from "@/lib/forms/deliver";
import { echoValues, resolveErrors } from "@/lib/forms/messages";
import { parseRequestTalent, readFormData, requestTalentFields, type RequestTalentField } from "@/lib/forms/schemas";
import type { FormState } from "@/lib/forms/state";

/**
 * Request-talent action (prd-hire-talent.md, page 5). Same contract as the
 * contact action: validate, spam checks, deliver; success only when delivery
 * succeeded, `not_configured` until a mail route is chosen.
 */
export async function submitRequestTalent(
  _previous: FormState<RequestTalentField>,
  formData: FormData,
): Promise<FormState<RequestTalentField>> {
  const raw = readFormData(formData, [...requestTalentFields, "website", "elapsedMs"]);
  const values = echoValues(raw, requestTalentFields);
  const parsed = parseRequestTalent(raw);

  if (!parsed.ok) {
    if (parsed.spam) return { status: "error", errors: {}, values };
    return { status: "invalid", errors: resolveErrors(parsed.errors, requestTalentForm.fields), values };
  }

  const delivery = await deliverSubmission("request-talent", parsed.data);
  if (delivery.ok) return { status: "success", errors: {}, values: {} };
  return { status: delivery.reason === "not_configured" ? "not_configured" : "error", errors: {}, values };
}
