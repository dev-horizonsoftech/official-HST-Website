import { z } from "zod";
import { errorCodes, formOptions, genericMimeTypes, limits, minimums, phoneRule, ranges, resumeTypes, type ErrorCode } from "./limits";

export { errorCodes, formOptions, limits, resumeAccept, type ErrorCode } from "./limits";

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
export const contactFields = ["topic", "name", "email", "company", "phone", "message"] as const;
export type ContactField = (typeof contactFields)[number];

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

/* ------------------------------------------------------------------ */
/* Design v2 forms: request talent, submit resume, job application      */
/* ------------------------------------------------------------------ */

/** Required text with a minimum length ("too_short"). */
function textMin(min: number, max: number) {
  return z.preprocess(
    (value) => (typeof value === "string" ? value : ""),
    z
      .string()
      .trim()
      .min(1, "required")
      .pipe(bounded(max, true))
      .refine((value) => value.length >= min, "too_short"),
  );
}

const phonePattern = /^[0-9 +().-]+$/;

/** Phone: 7 to 40 characters, digits, spaces and + ( ) - . only (so never CR/LF). */
function phone(required: boolean) {
  const rule = z
    .string()
    .trim()
    .refine(
      (value) => value.length >= phoneRule.min && value.length <= phoneRule.max && phonePattern.test(value),
      "invalid_phone",
    );
  return z.preprocess(
    (value) => (typeof value === "string" && value.trim() !== "" ? value : undefined),
    required ? z.string({ error: "required" }).pipe(rule) : rule.optional(),
  );
}

/** One value from a fixed list. Blank is "required" (or undefined when optional); anything else unknown is "invalid_option". */
function choice<const Values extends readonly [string, ...string[]]>(values: Values, required: boolean) {
  const rule = z.string().refine((value) => (values as readonly string[]).includes(value), "invalid_option");
  return z.preprocess(
    (value) => (typeof value === "string" && value.trim() !== "" ? value.trim() : undefined),
    required ? z.string({ error: "required" }).pipe(rule) : rule.optional(),
  ) as unknown as z.ZodType<Values[number]>;
}

function optionalChoice<const Values extends readonly [string, ...string[]]>(values: Values) {
  return choice(values, false) as unknown as z.ZodType<Values[number] | undefined>;
}

/** Checkbox group: zero or more values from a fixed list (FormData.getAll). */
function choices<const Values extends readonly [string, ...string[]]>(values: Values) {
  return z.preprocess(
    (value) => {
      const list = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
      return [...new Set(list.filter((item): item is string => typeof item === "string" && item !== ""))];
    },
    z.array(z.string()).refine((list) => list.every((item) => (values as readonly string[]).includes(item)), "invalid_option"),
  ) as unknown as z.ZodType<Values[number][]>;
}

/** Optional whole number in a range ("out_of_range" for anything else). */
const headcount = z.preprocess(
  (value) => (typeof value === "string" && value.trim() !== "" ? value.trim() : undefined),
  z
    .string()
    .refine((value) => /^\d{1,3}$/.test(value), "out_of_range")
    .transform(Number)
    .refine((value) => value >= ranges.headcount.min && value <= ranges.headcount.max, "out_of_range")
    .optional(),
);

/** A required resume: PDF, DOC or DOCX, 5 MB at most. A link alone is not enough here. */
const requiredResume = z.preprocess(
  (value) => (value instanceof File && (value.size > 0 || value.name !== "") ? value : undefined),
  z
    .custom<File>((value) => value instanceof File, "required")
    .refine((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      const mimes = resumeTypes[extension];
      if (!mimes) return false;
      return mimes.includes(file.type) || genericMimeTypes.includes(file.type);
    }, "file_type")
    .refine((file) => file.size <= limits.resumeBytes, "file_size")
    .transform((file): ResumeFile => ({ name: file.name, type: file.type, size: file.size })),
);

/* Contact (prd-company.md, page 2) */

/**
 * Company is required for the topics in `formOptions.contactCompanyRequired`
 * and optional otherwise; the server enforces it, so it holds without JavaScript.
 */
export const contactSchema = z
  .object({
    topic: choice(formOptions.contactTopic, true),
    name: text(limits.name, { singleLine: true }),
    email,
    company: optionalText(limits.company, { singleLine: true }),
    phone: phone(false),
    message: text(limits.message),
    website: honeypot,
    elapsedMs,
  })
  .superRefine((value, context) => {
    const required = (formOptions.contactCompanyRequired as readonly string[]).includes(value.topic);
    if (required && !value.company) context.addIssue({ code: "custom", path: ["company"], message: "required" });
  });
export type ContactSubmission = Omit<z.output<typeof contactSchema>, "website" | "elapsedMs">;

/* Request talent (prd-hire-talent.md, page 5) */

export const requestTalentFields = [
  "name",
  "email",
  "phone",
  "company",
  "yourRole",
  "roles",
  "engagement",
  "headcount",
  "location",
  "workArrangement",
  "start",
  "details",
] as const;
export type RequestTalentField = (typeof requestTalentFields)[number];

export const requestTalentSchema = z.object({
  name: text(limits.name, { singleLine: true }),
  email,
  phone: phone(false),
  company: text(limits.company, { singleLine: true }),
  yourRole: optionalText(limits.yourRole, { singleLine: true }),
  roles: textMin(minimums.roles, limits.roles),
  engagement: choice(formOptions.requestEngagement, true),
  headcount,
  location: textMin(minimums.location, limits.location),
  workArrangement: optionalChoice(formOptions.workArrangement),
  start: choice(formOptions.start, true),
  details: optionalText(limits.details),
  website: honeypot,
  elapsedMs,
});
export type RequestTalentSubmission = Omit<z.output<typeof requestTalentSchema>, "website" | "elapsedMs">;

export function parseRequestTalent(
  raw: Record<string, unknown>,
): ParseResult<RequestTalentSubmission, RequestTalentField> {
  const result = requestTalentSchema.safeParse(raw);
  if (!result.success) return toErrors<RequestTalentField>(result.error.issues);
  const { website, elapsedMs: _elapsed, ...data } = result.data;
  void website;
  void _elapsed;
  return { ok: true, data };
}

/* Candidates: submit resume and apply to a job (prd-jobs.md, pages 3 and 4) */

export type CandidateOptions = {
  /**
   * Work authorisation answers. Not rendered at L1 (assumption A5): while this
   * is empty the field is not part of the schema and any posted value is
   * ignored. Content confirms the options; nothing else changes.
   */
  workAuthorizationOptions?: readonly string[];
};

function candidateBase(options: CandidateOptions) {
  const authorization = options.workAuthorizationOptions ?? [];
  return {
    firstName: text(limits.firstName, { singleLine: true }),
    lastName: text(limits.lastName, { singleLine: true }),
    email,
    phone: phone(true),
    cityState: textMin(minimums.cityState, limits.cityState),
    resume: requiredResume,
    link,
    notes: optionalText(limits.notes),
    ...(authorization.length > 0
      ? { workAuthorization: choice(authorization as unknown as readonly [string, ...string[]], true) }
      : {}),
    website: honeypot,
    elapsedMs,
  };
}

export const resumeFields = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "cityState",
  "skillArea",
  "preferredEngagement",
  "preferredWork",
  "resume",
  "link",
  "notes",
  "workAuthorization",
] as const;
export type ResumeField = (typeof resumeFields)[number];
/** Checkbox groups: read with FormData.getAll. */
export const multiValueFields = ["preferredEngagement", "preferredWork"] as const;

export function resumeSchema(options: CandidateOptions & { skillAreas: readonly string[] }) {
  const skillValues = [...options.skillAreas, formOptions.otherSkillArea] as unknown as readonly [string, ...string[]];
  return z.object({
    ...candidateBase(options),
    skillArea: choice(skillValues, true),
    preferredEngagement: choices(formOptions.preferredEngagement),
    preferredWork: choices(formOptions.workArrangement),
  });
}

export type ResumeSubmission = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cityState: string;
  skillArea: string;
  preferredEngagement: string[];
  preferredWork: string[];
  resume: ResumeFile;
  link?: string;
  notes?: string;
  workAuthorization?: string;
};

export function parseResume(
  raw: Record<string, unknown>,
  options: CandidateOptions & { skillAreas: readonly string[] },
): ParseResult<ResumeSubmission, ResumeField> {
  const result = resumeSchema(options).safeParse(raw);
  if (!result.success) return toErrors<ResumeField>(result.error.issues);
  const { website, elapsedMs: _elapsed, ...data } = result.data as ResumeSubmission & { website: string; elapsedMs?: string };
  void website;
  void _elapsed;
  return { ok: true, data };
}

export const jobApplicationFields = [
  "jobId",
  "firstName",
  "lastName",
  "email",
  "phone",
  "cityState",
  "resume",
  "link",
  "notes",
  "workAuthorization",
] as const;
export type JobApplicationField = (typeof jobApplicationFields)[number];

/**
 * `isOpenJob` decides whether the posted id is an open role. A closed,
 * unknown or malformed id is "job_closed" ("This role has closed"), never success.
 */
export function jobApplicationSchema(options: CandidateOptions & { isOpenJob: (id: string) => boolean }) {
  return z.object({
    ...candidateBase(options),
    jobId: z.preprocess(
      (value) => (typeof value === "string" ? value.trim() : ""),
      z.string().refine((id) => /^j\d{4,}$/.test(id) && options.isOpenJob(id), "job_closed"),
    ),
  });
}

export type JobApplicationSubmission = Omit<ResumeSubmission, "skillArea" | "preferredEngagement" | "preferredWork"> & {
  jobId: string;
};

export function parseJobApplication(
  raw: Record<string, unknown>,
  options: CandidateOptions & { isOpenJob: (id: string) => boolean },
): ParseResult<JobApplicationSubmission, JobApplicationField> {
  const result = jobApplicationSchema(options).safeParse(raw);
  if (!result.success) return toErrors<JobApplicationField>(result.error.issues);
  const { website, elapsedMs: _elapsed, ...data } = result.data as JobApplicationSubmission & {
    website: string;
    elapsedMs?: string;
  };
  void website;
  void _elapsed;
  return { ok: true, data };
}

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
  const { topic, name, email, company, phone, message } = result.data;
  return { ok: true, data: { topic, name, email, company, phone, message } };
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

/**
 * Reads the named fields from FormData; files stay File, everything else a
 * string. Names in `multi` (checkbox groups) are read as arrays.
 */
export function readFormData(
  formData: FormData,
  names: readonly string[],
  multi: readonly string[] = [],
): Record<string, unknown> {
  const raw: Record<string, unknown> = {};
  for (const name of names) {
    if (multi.includes(name)) {
      raw[name] = formData.getAll(name);
      continue;
    }
    const value = formData.get(name);
    if (value !== null) raw[name] = value;
  }
  return raw;
}
