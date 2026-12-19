import { fromFact } from "@/lib/content";
import type { Fact, Link, PageMeta, RichText } from "./types";

/**
 * /eeo (docs/product/prd-compliance.md, copy: docs/copy-v2/compliance.md).
 * DRAFT: the commitment and accommodation wording wait for counsel (C5), so
 * they are gated; until then the page shows the h1, the accommodation route
 * through the contact form, and the federal notice link. E-Verify is absent
 * until C12 (A6).
 */

const counselC5 = (what: string) => `counsel: C5 ${what}`;

export const eeoPage = {
  meta: {
    title: "Equal Employment Opportunity | Horizon Softech",
    description:
      "Horizon Softech's equal employment opportunity statement, and how to ask for a reasonable accommodation when you apply or interview.",
    path: "/eeo",
  } satisfies PageMeta,
  eyebrow: "Legal",
  h1: "Equal employment opportunity",
  lastUpdatedLabel: "Last updated",
  lastUpdated: { value: null, confirm: "publication date" } as Fact<string | null>,
  /** v3 (HS-090): accessible name of the Prose section and its contents list. */
  proseLabel: "On this page",

  commitment: {
    id: "commitment",
    heading: "Our commitment",
    paragraphs: [
      [
        {
          value:
            "Horizon Softech provides equal employment opportunity to all applicants and employees. We do not discriminate on the basis of race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, veteran status or any other characteristic protected by federal, state or local law.",
          confirm: counselC5("EEO statement"),
        },
      ],
      [
        {
          value:
            "This applies to every part of hiring and employment with us, including recruiting, screening, submitting candidates to clients, pay, assignments and ending an assignment. It applies to applicants and to consultants on assignment.",
          confirm: counselC5("scope of the statement"),
        },
      ],
      [
        {
          value:
            "We also ask the employers we work with to consider candidates on the same basis. If you think you were treated unfairly by us in a hiring process, tell us at the contact below.",
          confirm: "C5 whether Horizon wants to make this statement; counsel",
        },
      ],
    ] as readonly RichText[],
  },

  accommodation: {
    id: "accommodation",
    label: "Accommodation",
    heading: "Requesting a reasonable accommodation",
    body: [
      {
        value:
          "If you have a disability and need an accommodation to apply, to interview or to do a job, tell us. You do not need to say more than what you need. Ask at any point, before or after you apply. We will talk with you about what would help and what is possible.",
        confirm: counselC5("accommodation wording"),
      },
    ] as RichText,
    contact: fromFact<{ email: string; phone: string }>(
      { value: null, confirm: "C5 accommodation contact (email and phone)" },
      (contact) => `Email ${contact.email} or call ${contact.phone}.`,
    ),
    /** Shown while the contact is unconfirmed: the sentence is the link. */
    fallbackLink: { label: 'Use the contact form and choose "Something else"', href: "/contact?topic=other" } satisfies Link,
  },

  notices: {
    id: "notices",
    label: "Notices",
    heading: "Required notices",
    body: "The U.S. Equal Employment Opportunity Commission publishes a poster that explains your rights as an applicant and employee.",
    /** Government host (prd-compliance.md outbound-link decision). */
    link: { label: 'Read the federal "Know Your Rights" poster', href: "https://www.eeoc.gov/poster" } satisfies Link,
  },
} as const;
