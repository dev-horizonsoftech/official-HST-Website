import { z } from "zod";
import { errorCodes, genericMimeTypes, limits, resumeTypes, type ErrorCode } from "./limits";

export { errorCodes, limits, resumeAccept, type ErrorCode } from "./limits";

/**
 * Zod schemas for the Contact and Careers forms, shared by the server actions
 * and tests/unit/forms.test.ts. Issue messages are error CODES, not copy: the
 * action maps each code to a message from src/content (see `errorMessage`).
 */

const lineBreak = /[\r\n]/;

/** Trimmed, length-limited text; single-line fields also refuse CR/LF (header injection). */
function bounded(max: number, singleLine: boolean) {
  const schema = z.string().trim().max(max, "too_long");
  return singleLine ? schema.refine((value) => !lineBreak.test(value), "header_injection") : schema;
}

/** Required text: missing or blank is "required". */
function text(max: number, options: { singleLine?: boolean } = {}) {
  return z.preprocess(
    (value) => (typeof value === "string" ? value : ""),
    z.string().trim().min(1, "required").pipe(bounded(max, options.singleLine ?? false)),
  );
}

/** Optional text: blank becomes undefined. */
function optionalText(max: number, options: { singleLine?: boolean } = {}) {
  return z.preprocess(
    (value) => (typeof value === "string" && value.trim() !== "" ? value : undefined),
    bounded(max, options.singleLine ?? false).optional(),
  );
}

const email = z.preprocess(
  (value) => (typeof value === "string" ? value : ""),
  z
    .string()
    .trim()
    .min(1, "required")
    .max(limits.email, "too_long")
    .refine((value) => !lineBreak.test(value), "header_injection")
    .pipe(z.email("invalid_email")),
);

const link = z.preprocess(
  (value) => (typeof value === "string" && value.trim() !== "" ? value : undefined),
  bounded(limits.link, true)
    .refine((value) => /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(value), "invalid_url")
    .optional(),
);

/** Honeypot: a field people never see. Any value means a bot filled it. */
const honeypot = z.preprocess(
  (value) => (typeof value === "string" ? value : ""),
  z.string().refine((value) => value.length === 0, "spam"),
);

/**
 * Milliseconds the visitor spent on the form, set by the client on submit.
 * Missing (no JavaScript) is allowed so the form still works without it; the
 * honeypot covers that path. Present and too fast, or not a number, is spam.
 */
const elapsedMs = z.preprocess(
  (value) => (typeof value === "string" && value !== "" ? value : undefined),
  z
    .string()
    .optional()
    .refine((value) => {
      if (value === undefined) return true;
      const ms = Number(value);
      return Number.isFinite(ms) && ms >= limits.minSubmitMs;
    }, "spam"),
);

/** Field names the server parses (and the client renders). */
export const contactFields = ["name", "email", "company", "message"] as const;
export type ContactField = (typeof contactFields)[number];

export const contactSchema = z.object({
  name: text(limits.name, { singleLine: true }),
  email,
  company: text(limits.company, { singleLine: true }),
  message: text(limits.message),
  website: honeypot,
  elapsedMs,
});
export type ContactSubmission = Omit<z.output<typeof contactSchema>, "website" | "elapsedMs">;

/** A resume as the server keeps it: metadata only, the bytes are not stored. */
export type ResumeFile = { name: string; type: string; size: number };

const resume = z.preprocess(
  // An empty file input posts a File with no name and no bytes.
  (value) => (value instanceof File && (value.size > 0 || value.name !== "") ? value : undefined),
  z
    .instanceof(File)
    .refine((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      const mimes = resumeTypes[extension];
      if (!mimes) return false;
      return mimes.includes(file.type) || genericMimeTypes.includes(file.type);
    }, "file_type")
    .refine((file) => file.size <= limits.resumeBytes, "file_size")
    .transform((file): ResumeFile => ({ name: file.name, type: file.type, size: file.size }))
    .optional(),
);

export const applicationFields = ["name", "email", "phone", "link", "role", "resume", "message"] as const;
export type ApplicationField = (typeof applicationFields)[number];

export const applicationSchema = z
  .object({
    name: text(limits.name, { singleLine: true }),
    email,
    phone: optionalText(limits.phone, { singleLine: true }),
    link,
    role: optionalText(limits.role, { singleLine: true }),
    resume,
    message: text(limits.message),
    website: honeypot,
    elapsedMs,
  })
  .superRefine((value, context) => {
    // Copy: "Resume (optional if a link is given)".
    if (!value.resume && !value.link) {
      context.addIssue({ code: "custom", path: ["resume"], message: "resume_or_link" });
    }
  });
export type ApplicationSubmission = Omit<z.output<typeof applicationSchema>, "website" | "elapsedMs">;

/** Fields that only exist to catch bots. */
const honeypotField = "website";
const spamFields = new Set([honeypotField, "elapsedMs"]);

export type ParseResult<Data, Field extends string> =
  | { ok: true; data: Data }
  | { ok: false; spam: true }
  | { ok: false; spam: false; errors: Partial<Record<Field, ErrorCode>> };

/**
 * Validates raw form values. Returns the first error code per field, or
 * `spam` when the honeypot is filled (always, so a bot learns nothing) or when
 * the timing check failed and no field has an error.
 */
export function parseContact(raw: Record<string, unknown>): ParseResult<ContactSubmission, ContactField> {
  const result = contactSchema.safeParse(raw);
  if (!result.success) return toErrors<ContactField>(result.error.issues);
  const { name, email, company, message } = result.data;
  return { ok: true, data: { name, email, company, message } };
}

export function parseApplication(
  raw: Record<string, unknown>,
): ParseResult<ApplicationSubmission, ApplicationField> {
  const result = applicationSchema.safeParse(raw);
  if (!result.success) return toErrors<ApplicationField>(result.error.issues);
  const { name, email, phone, link, role, resume, message } = result.data;
  return { ok: true, data: { name, email, phone, link, role, resume, message } };
}

function toErrors<Field extends string>(
  issues: readonly z.core.$ZodIssue[],
): { ok: false; spam: true } | { ok: false; spam: false; errors: Partial<Record<Field, ErrorCode>> } {
  const errors: Partial<Record<Field, ErrorCode>> = {};
  let tooFast = false;
  for (const issue of issues) {
    const field = String(issue.path[0] ?? "");
    // A filled honeypot is a bot: say nothing about the fields.
    if (field === honeypotField) return { ok: false, spam: true };
    if (spamFields.has(field)) {
      tooFast = true;
      continue;
    }
    const code = (errorCodes as readonly string[]).includes(issue.message) ? (issue.message as ErrorCode) : "required";
    if (field && !(field in errors)) errors[field as Field] = code;
  }
  // A fast submit with field errors is most likely a person pressing send
  // early: show the field errors. Fast and otherwise valid counts as spam.
  if (Object.keys(errors).length > 0) return { ok: false, spam: false, errors };
  if (tooFast) return { ok: false, spam: true };
  return { ok: false, spam: false, errors };
}

/** Reads the named fields from FormData; files stay File, everything else a string. */
export function readFormData(formData: FormData, names: readonly string[]): Record<string, unknown> {
  const raw: Record<string, unknown> = {};
  for (const name of names) {
    const value = formData.get(name);
    if (value !== null) raw[name] = value;
  }
  return raw;
}
