"use server";

import { candidateForm } from "@/content/forms";
import { skillAreas } from "@/content/skillAreas";
import { shown } from "@/lib/content";
import { deliverSubmission } from "@/lib/forms/deliver";
import { echoValues, resolveErrors } from "@/lib/forms/messages";
import { multiValueFields, parseResume, readFormData, resumeFields, type ResumeField } from "@/lib/forms/schemas";
import type { FormState } from "@/lib/forms/state";

/** Text fields echoed back after a round trip (a file input cannot be refilled). */
const echoFields = resumeFields.filter((field) => field !== "resume");

/**
 * Submit-resume action (prd-jobs.md, page 4). The skill area must be a
 * confirmed area or "Other". The resume is required, checked for type and
 * size, and never stored. Success only when delivery succeeded.
 */
export async function submitResume(_previous: FormState<ResumeField>, formData: FormData): Promise<FormState<ResumeField>> {
  const raw = readFormData(formData, [...resumeFields, "website", "elapsedMs"], multiValueFields);
  const values = echoValues(raw, echoFields);
  const parsed = parseResume(raw, {
    skillAreas: shown(skillAreas).map((area) => area.slug),
    workAuthorizationOptions: candidateForm.options.workAuthorization.map((option) => option.value),
  });

  if (!parsed.ok) {
    if (parsed.spam) return { status: "error", errors: {}, values };
    return { status: "invalid", errors: resolveErrors(parsed.errors, candidateForm.fields), values };
  }

  const delivery = await deliverSubmission("resume", parsed.data);
  if (delivery.ok) return { status: "success", errors: {}, values: {} };
  return { status: delivery.reason === "not_configured" ? "not_configured" : "error", errors: {}, values };
}
