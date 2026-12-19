import type {
  ApplicationSubmission,
  ContactSubmission,
  JobApplicationSubmission,
  RequestTalentSubmission,
  ResumeSubmission,
} from "./schemas";

/**
 * The one place a validated submission leaves the site.
 *
 * The delivery route (company mail server over SMTP, or a mail service) is an
 * open sponsor decision (kickoff question 30), so nothing is wired yet and this
 * returns `not_configured`. The actions never report success unless this
 * returns `{ ok: true }`. Wiring a provider later is a change to this file
 * only: send the message, return `{ ok: true }`, or `{ ok: false, reason:
 * "failed" }` when the provider errors.
 */

export type SubmissionKind = "contact" | "application" | "request-talent" | "resume" | "job-application";

export type SubmissionData = {
  contact: ContactSubmission;
  application: ApplicationSubmission;
  "request-talent": RequestTalentSubmission;
  resume: ResumeSubmission;
  "job-application": JobApplicationSubmission;
};

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

export async function deliverSubmission<Kind extends SubmissionKind>(
  kind: Kind,
  data: SubmissionData[Kind],
): Promise<DeliveryResult> {
  void kind;
  void data;
  return { ok: false, reason: "not_configured" };
}
