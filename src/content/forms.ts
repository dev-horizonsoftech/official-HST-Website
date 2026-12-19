import type { ErrorCode } from "@/lib/forms/limits";
import { fromFact } from "@/lib/content";
import { company } from "./company";
import type { Link, RichText } from "./types";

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
    one: "Please fix 1 problem before sending",
    many: "Please fix {count} problems before sending",
  },
  /** Label of the hidden anti-spam field (screen readers never reach it; bots read it). */
  honeypotLabel: "Leave this field empty",
  /** Default message per error code; a field's own `error` copy wins for "required" and "invalid_email". */
  errors: {
    required: "Please fill in this field.",
    too_long: "Please keep this to {max} characters or fewer.",
    invalid_email: "Please enter an email address, for example name@company.com.",
    invalid_url: "Enter a link that starts with https://",
    header_injection: "Please keep this on one line.",
    file_type: "Attach a PDF, DOC or DOCX file.",
    file_size: "Your file is larger than 5 MB. Attach a smaller one.",
    resume_or_link: "Please add your resume or a link to your profile.",
    too_short: "Please enter at least {min} characters.",
    invalid_phone: "Enter a phone number with digits, spaces and + ( ) - . only.",
    invalid_option: "Please choose one of the options.",
    out_of_range: "Please enter a whole number from {min} to {max}.",
    /** docs/copy-v2/system.md "Role closed error" (heading and body in one message). */
    job_closed: "This role has closed. We are no longer taking applications for it. See open roles, or send us your resume for future ones.",
    spam: "Please fill in this field.",
  } satisfies Record<ErrorCode, string>,
} as const;

/**
 * Request-talent form (docs/product/prd-hire-talent.md, page 5). Labels and
 * option names from the PRD field table; help text, errors and outcome copy
 * engineer-drafted, pending hs-cmo review. The page copy (h1, lead, "what
 * happens next") belongs to src/content/hireTalent.ts.
 */
export const requestTalentForm = {
  fields: {
    name: { label: "Name", error: "Please enter your name." },
    email: { label: "Work email", error: "Please enter your work email address." },
    phone: { label: "Phone", optional: true },
    company: { label: "Company", error: "Please enter your company." },
    yourRole: { label: "Your role", optional: true },
    roles: { label: "Role(s) to fill", placeholder: "e.g. Two SAP MM analysts", error: "Please tell us which role or roles you need to fill." },
    engagement: { label: "Engagement type", error: "Please choose an engagement type." },
    headcount: { label: "Number of people", optional: true },
    location: {
      label: "Work location",
      help: "City and state, or remote. For example: Detroit, MI or Remote, U.S.",
      error: "Please enter where the work is based.",
    },
    workArrangement: { label: "Work arrangement", optional: true },
    start: { label: "Start", error: "Please choose when you need someone to start." },
    details: {
      label: "Details",
      optional: true,
      help: "Key skills, duration, rate or salary range if known, and your interview process.",
    },
  },
  options: {
    engagement: {
      contract: "Contract",
      "contract-to-hire": "Contract-to-hire",
      "direct-hire": "Direct hire",
      "not-sure": "Not sure yet",
    },
    workArrangement: { onsite: "Onsite", hybrid: "Hybrid", remote: "Remote" },
    start: {
      asap: "As soon as possible",
      "within-30-days": "Within 30 days",
      "1-3-months": "1 to 3 months",
      "planning-ahead": "Planning ahead",
    },
    /** Empty first option of every select (never preselect). */
    placeholder: "Select…",
  },
  submitLabel: "Request talent",
  success: {
    title: "Request received",
    body: "We have your request and will contact you about next steps.",
  },
  error: "Something went wrong and your request did not send. Please try again.",
  notLive: "Online requests are not switched on yet, so your request has not been sent.",
  successLink: { label: "How we work", href: "/hire-talent/how-we-work" } satisfies Link,
  /** mailto: fallback under the error and not-live messages; renders only once the address is confirmed. */
  directEmail: {
    label: company.email,
    href: fromFact(company.email, (email) => `mailto:${email}`),
  },
  consent: {
    text: "By sending this you agree to our",
    link: { label: "Privacy Policy", href: "/privacy" } satisfies Link,
  },
  /** Section label over the request-talent page's next-steps block (HS-089). */
  next: { label: "What happens next" },
} as const;

/**
 * Candidate forms: submit resume and apply to a role (docs/product/prd-jobs.md,
 * pages 3 and 4; copy: docs/copy-v2/system.md "Apply form" and "Submit resume
 * form"). Page copy (h1, leads, consent lines per page) is in
 * src/content/jobSeekers.ts. Every `[confirm: C2]` reply promise is gated.
 */
const replyPromise = "C2 reply promise (who reviews and whether they reply)";

export const candidateForm = {
  fields: {
    jobId: { label: "Role" },
    firstName: { label: "First name", error: "Enter your first name." },
    lastName: { label: "Last name", error: "Enter your last name." },
    email: { label: "Email", help: "We write to you at this address.", error: "Enter your email address." },
    phone: { label: "Phone", help: "A number where a recruiter can reach you.", error: "Enter your phone number." },
    cityState: { label: "City and state", help: "For example, Troy, MI.", error: "Enter your city and state." },
    skillArea: { label: "Main skill area", help: "Pick the closest match.", error: "Choose your main skill area." },
    preferredEngagement: { label: "Preferred engagement", optional: true, help: "Tick any that suit you." },
    preferredWork: { label: "Preferred work arrangement", optional: true, help: "Tick any that suit you." },
    resume: { label: "Resume", help: "PDF, DOC or DOCX, up to 5 MB.", error: "Attach your resume." },
    link: { label: "LinkedIn or portfolio link", optional: true, help: "A link that starts with https://" },
    notes: {
      label: "Anything we should know",
      optional: true,
      help: "For example, when you could start, or the work arrangement you want.",
    },
    workAuthorization: { label: "Work authorization", error: "Please choose an answer." },
  },
  options: {
    engagement: { contract: "Contract", "contract-to-hire": "Contract-to-hire", "direct-hire": "Direct hire" },
    work: { onsite: "Onsite", hybrid: "Hybrid", remote: "Remote" },
    otherSkillArea: "Other",
    placeholder: "Select…",
    /** Gated (assumption A5): stays empty, so the question is not rendered or accepted. */
    workAuthorization: [] as readonly { value: string; label: string }[],
  },
  /** Read-only row at the top of a job application: "Applying for: {title}". */
  applyingFor: "Applying for",
  resume: {
    submitLabel: "Send resume",
    success: {
      title: "Resume received",
      body: [
        "Thank you.",
        {
          value: " A recruiter will review your resume against open and upcoming roles and contact you if there is a fit.",
          confirm: replyPromise,
        },
        { value: " We do not reply to every resume.", confirm: "C2 whether this is the practice" },
      ] satisfies RichText,
    },
    successLink: { label: "Search jobs", href: "/jobs" } satisfies Link,
    error:
      "We could not send your resume. Something went wrong and your resume was not sent. What you entered is still on this page. Try again in a moment.",
  },
  apply: {
    submitLabel: "Send application",
    success: {
      title: "Application sent",
      /** "{title}" is the role title, filled by the apply page. */
      body: [
        "Thank you. We have your application for {title}.",
        { value: " A recruiter will review it and contact you if it fits.", confirm: replyPromise },
      ] satisfies RichText,
    },
    successLink: { label: "Back to all jobs", href: "/jobs" } satisfies Link,
    error:
      "We could not send your application. Something went wrong and your application was not sent. What you entered is still on this page. Try again in a moment.",
  },
  /** Generic delivery error (overridden per form by `apply.error` / `resume.error`). */
  error:
    "We could not send your application. Something went wrong and your application was not sent. What you entered is still on this page. Try again in a moment.",
  /** The honest "not switched on" state: never a success tone, never a fake confirmation. */
  notLive: [
    "Applications and resumes are not switched on yet. Nothing you attach or enter here will be sent.",
    fromFact(company.careersEmail, (email) => ` Until then, email us at ${email}.`, " Please check back soon."),
  ] satisfies RichText,
  successLink: { label: "See open roles", href: "/jobs" } satisfies Link,
  /** mailto: fallback under the error and not-live messages; renders only once the address is confirmed. */
  directEmail: {
    label: company.careersEmail,
    href: fromFact(company.careersEmail, (email) => `mailto:${email}`),
  },
  /** Default consent line; each page passes its own from src/content/jobSeekers.ts. */
  consent: {
    text: "We use what you send to consider you for this role and similar roles. See",
    link: { label: "how we handle applicant data", href: "/privacy#applicants" },
  },
} as const;
