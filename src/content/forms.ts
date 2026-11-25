import type { ErrorCode } from "@/lib/forms/limits";

/**
 * Form chrome shared by the Contact and Careers forms. docs/copy has none of
 * this, so it is engineer-drafted functional copy in the site voice, pending
 * hs-cmo review (same status as src/content/system.ts).
 */
export const formCopy = {
  /** After an optional field's label. */
  optional: "(optional)",
  /** Submit label while sending. */
  submitting: "Sending…",
  /** Submit label after a delivery error. */
  retry: "Try again",
  /** Heading of the error summary at the top of the form. */
  summary: {
    one: "Check 1 field",
    many: "Check {count} fields",
  },
  /** Label of the hidden anti-spam field (screen readers never reach it; bots read it). */
  honeypotLabel: "Leave this field empty",
  /** Default message per error code; a field's own `error` copy wins for "required" and "invalid_email". */
  errors: {
    required: "Please fill in this field.",
    too_long: "Please keep this to {max} characters or fewer.",
    invalid_email: "Please enter an email address, for example name@company.com.",
    invalid_url: "Please enter the full link, starting with https://.",
    header_injection: "Please keep this on one line.",
    file_type: "Please choose a PDF or Word file.",
    file_size: "Please choose a file of 5 MB or less.",
    resume_or_link: "Please add your resume or a link to your profile.",
    spam: "Please fill in this field.",
  } satisfies Record<ErrorCode, string>,
} as const;
