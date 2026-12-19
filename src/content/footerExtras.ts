import type { PageMeta } from "./types";

/**
 * Footer pieces that are not navigation (direction.md 9.0 G). Navigation, the EEO line
 * and the legal bar stay in nav.ts. The night footer (HS-059) no longer carries the job
 * alerts form; its copy stays because the job-alerts action reads it.
 * Job-alert copy is engineer-drafted pending hs-cmo review.
 */
export const footerExtras = {
  /** The name set huge across the footer's foot, cropped by its bottom edge (decorative). */
  wordmark: "horizon",

  /** Job alerts by email: the reference's newsletter block, on the honest "not switched on" pattern. */
  jobAlerts: {
    heading: "Job alerts by email.",
    label: "Email address",
    placeholder: "Email",
    submit: "Get alerts",
    errors: {
      required: "Please enter your email address.",
      invalid: "Please enter a valid email address, like name@example.com.",
    },
    /** Shown after a valid submit: nothing is stored or sent until alerts are switched on. */
    notConfigured: "Job alerts are not switched on yet, so we have not saved your address. Search open roles or submit your resume instead.",
    error: "Something went wrong. Please try again.",
  },
} as const;

/** Unused by pages; keeps the shape CMS-friendly. */
export type FooterExtras = typeof footerExtras & { meta?: PageMeta };
