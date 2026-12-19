"use server";

import { candidateForm } from "@/content/forms";
import { findJobById } from "@/lib/jobs";
import { deliverSubmission } from "@/lib/forms/deliver";
import { echoValues, resolveErrors } from "@/lib/forms/messages";
import { jobApplicationFields, parseJobApplication, readFormData, type JobApplicationField } from "@/lib/forms/schemas";
import type { FormState } from "@/lib/forms/state";

const echoFields = jobApplicationFields.filter((field) => field !== "resume");

/**
 * Job application action (prd-jobs.md, page 3). The hidden job id must be an
 * open role in src/content/jobs.ts; a closed or unknown id is a field error
 * ("This role has closed"), never success.
 */
export async function submitJobApplication(
  _previous: FormState<JobApplicationField>,
  formData: FormData,
): Promise<FormState<JobApplicationField>> {
  const raw = readFormData(formData, [...jobApplicationFields, "website", "elapsedMs"]);
  const values = echoValues(raw, echoFields);
  const parsed = parseJobApplication(raw, {
    isOpenJob: (id) => findJobById(id)?.status === "open",
    workAuthorizationOptions: candidateForm.options.workAuthorization.map((option) => option.value),
  });

  if (!parsed.ok) {
    if (parsed.spam) return { status: "error", errors: {}, values };
    return { status: "invalid", errors: resolveErrors(parsed.errors, candidateForm.fields), values };
  }

  const delivery = await deliverSubmission("job-application", parsed.data);
  if (delivery.ok) return { status: "success", errors: {}, values: {} };
  return { status: delivery.reason === "not_configured" ? "not_configured" : "error", errors: {}, values };
}
