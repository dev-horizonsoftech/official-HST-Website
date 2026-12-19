import { fromFact } from "@/lib/content";
import type { Fact, Gated, Link, RichText } from "./types";

/**
 * Shared compliance snippets (docs/product/prd-compliance.md "Shared content",
 * copy: docs/copy-v2/compliance.md and fraud-alert.md). Used by the job pages,
 * the apply and resume pages, /eeo, /fraud-alert and the footer.
 *
 * DRAFTS. Every `[counsel: C5]` line waits for counsel and every
 * `[confirm: ...]` line for the sponsor, so each is a gated Fact here and does
 * not render until its note is removed. Nothing in this file states that
 * Horizon is a federal contractor, an E-Verify participant or a visa sponsor.
 */

const counselC5 = (what: string) => `counsel: C5 ${what}`;

/**
 * Recruiting email domains (content request C7). A company fact: moves to
 * src/content/company.ts (`recruitingDomains`, HS-032) when that lands; kept
 * here, null and gated, so no page can state a domain before it is confirmed.
 */
const recruitingDomains: Fact<string | null> = {
  value: null,
  confirm: "C7 recruiting email domains (e.g. horizonsoftech.net), joined as they should read in a sentence",
};

/** C7: "Horizon never asks candidates to pay anything." */
const neverAskPay = "C7 never-ask statement (Horizon never asks candidates to pay anything)";

export const compliance = {
  eeo: {
    /** Footer, every page, above the legal bar (max 200). Followed by `footerLink`. */
    footerLine: {
      value: "Horizon Softech provides equal employment opportunity to all applicants and employees.",
      confirm: counselC5("EEO footer line"),
    } satisfies Fact<string>,
    footerLink: { label: "See our EEO and accommodation page", href: "/eeo" } satisfies Link,
    /** Every job page and the apply pages (max 400). */
    jobFooter: {
      value:
        "Horizon Softech provides equal employment opportunity to all applicants and employees, without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, veteran status or any other characteristic protected by law.",
      confirm: counselC5("list of protected characteristics, including state and local ones"),
    } satisfies Fact<string>,
  },

  /** Job detail legal tail: accommodation sentence. */
  accommodation: {
    /** Renders once the accommodation contact is confirmed (C5). */
    withContact: fromFact<{ email: string }>(
      { value: null, confirm: "C5 accommodation contact" },
      (contact) => `If you need an accommodation to apply or interview, contact us at ${contact.email}.`,
    ),
    /** Fallback: the sentence, then a link to /eeo. */
    fallback: "If you need an accommodation to apply or interview, see our EEO and accommodation page.",
    fallbackLink: { label: "EEO and accommodation", href: "/eeo" } satisfies Link,
  },

  /** Job detail, under the pay range; shown only when the role has pay. */
  payNote: {
    heading: "About the pay range",
    text: {
      value:
        "The range is our good-faith estimate for this role. What you are offered depends on your skills, experience and the client's requirements.",
      confirm: counselC5("pay-transparency wording"),
    } satisfies Fact<string>,
  },

  /** A6 / C12: no copy drafted on purpose, so none can ship by accident. */
  everify: { value: null, confirm: "C12 participation, and the statement to publish" } as Fact<string | null>,

  /** C13: no items drafted on purpose. */
  consultantBenefits: {
    confirm: "C13 benefits for consultants on assignment, eligibility rules and caveat",
    heading: "Benefits",
    intro: "Benefits for consultants on assignment:",
    items: [] as readonly string[],
    caveat: "",
  } satisfies Gated & { heading: string; intro: string; items: readonly string[]; caveat: string },

  /**
   * The short fraud notice on /jobs, job pages, apply and submit-resume.
   * Without C7 the Horizon-specific promise drops out and the general
   * sentence takes its place; the link always shows.
   */
  fraudNotice: {
    sentence: [
      { value: "Horizon never asks candidates to pay anything.", confirm: neverAskPay, fallback: "Be careful with job offers." },
    ] satisfies RichText,
    readMore: " Read how to spot recruitment fraud.",
    /** /jobs only (max 120). */
    domainSentence: fromFact(recruitingDomains, (domains) => `Our recruiters write from ${domains}.`),
    link: { label: "Recruitment fraud alert", href: "/fraud-alert" } satisfies Link,
  },

  recruitingDomains,
} as const;
