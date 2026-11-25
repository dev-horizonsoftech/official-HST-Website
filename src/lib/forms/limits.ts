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
  /** Minimum time between the form appearing and being sent. */
  minSubmitMs: 3000,
  resumeBytes: 5 * 1024 * 1024,
} as const;

export const errorCodes = [
  "required",
  "too_long",
  "invalid_email",
  "invalid_url",
  "header_injection",
  "file_type",
  "file_size",
  "resume_or_link",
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
