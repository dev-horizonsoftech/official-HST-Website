/**
 * Form limits and error codes. No zod import, so client components can read
 * the limits (maxLength, accept) without shipping the schema library.
 */

export const limits = {
  name: 100,
  email: 254,
  company: 150,
  phone: 40,
  link: 500,
  role: 100,
  message: 5000,
  /* Request talent (prd-hire-talent.md) */
  yourRole: 100,
  roles: 150,
  location: 100,
  details: 3000,
  /* Submit resume and job application (prd-jobs.md) */
  firstName: 50,
  lastName: 50,
  cityState: 100,
  notes: 2000,
  /** Minimum time between the form appearing and being sent. */
  minSubmitMs: 3000,
  resumeBytes: 5 * 1024 * 1024,
} as const;

/** Minimum lengths, for the "too_short" message. */
export const minimums = {
  roles: 2,
  location: 2,
  cityState: 2,
} as const;

/** Whole-number ranges, for the "out_of_range" message. */
export const ranges = {
  headcount: { min: 1, max: 99 },
} as const;

/** Phone numbers: 7 to 40 characters of digits, spaces and + ( ) - . (checked in schemas.ts). */
export const phoneRule = { min: 7, max: 40 } as const;

export const errorCodes = [
  "required",
  "too_long",
  "invalid_email",
  "invalid_url",
  "header_injection",
  "file_type",
  "file_size",
  "resume_or_link",
  "too_short",
  "invalid_phone",
  "invalid_option",
  "out_of_range",
  "job_closed",
  "spam",
] as const;
export type ErrorCode = (typeof errorCodes)[number];

/** Accepted resume types: extension plus the MIME types browsers send for it. */
export const resumeTypes: Record<string, readonly string[]> = {
  pdf: ["application/pdf"],
  doc: ["application/msword"],
  docx: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
};
/** Some browsers send no type, or a generic one, for Word files. */
export const genericMimeTypes = ["", "application/octet-stream"];

export const resumeAccept = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/**
 * Option values for the request-talent and candidate forms. Values only: the
 * labels are copy in src/content/forms.ts.
 */
export const formOptions = {
  /** prd-hire-talent.md: Contract · Contract-to-hire · Direct hire · Not sure yet. */
  requestEngagement: ["contract", "contract-to-hire", "direct-hire", "not-sure"],
  /** Onsite · Hybrid · Remote. */
  workArrangement: ["onsite", "hybrid", "remote"],
  /** As soon as possible · Within 30 days · 1 to 3 months · Planning ahead. */
  start: ["asap", "within-30-days", "1-3-months", "planning-ahead"],
  /** Candidate preferences (prd-jobs.md submit resume): the three engagement types. */
  preferredEngagement: ["contract", "contract-to-hire", "direct-hire"],
  /** The "Other" choice in the candidate skill area select. */
  otherSkillArea: "other",
  /**
   * Contact topics (prd-company.md). "supplier" joins once the sponsor confirms
   * Horizon takes partner inquiries (C18; its option is gated in contact.ts).
   */
  contactTopic: ["hiring", "job", "consultant", "verification", "project", "other"],
  /** Topics that make Company required on the contact form. */
  contactCompanyRequired: ["hiring", "project", "supplier", "verification"],
} as const;
