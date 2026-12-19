import { fromFact } from "@/lib/content";
import { company } from "./company";
import { compliance } from "./compliance";
import type { Fact, Gated, Link, PageMeta, RichText } from "./types";

/**
 * /fraud-alert (docs/product/prd-compliance.md, copy: docs/copy-v2/fraud-alert.md).
 * General safety advice carries no marker: it is not a statement about
 * Horizon. Every practice Horizon promises is gated on C7. Outbound links go
 * only to .gov hosts. No visa or work-authorization wording (A5).
 */

const c7 = (what: string) => `C7 ${what}`;

export type FraudItem = Gated & { text: RichText };

export const fraudAlert = {
  meta: {
    title: "Recruitment Fraud Alert | Horizon Softech",
    description:
      "How to spot fake job offers and recruiter scams, how to check a message really came from Horizon, and where to report fraud.",
    path: "/fraud-alert",
  } satisfies PageMeta,
  eyebrow: "Find jobs",
  h1: "Recruitment fraud alert",
  lead: "Scammers pose as recruiters and use real company names to steal money and personal information. Here is how to spot a fake offer and what to do about it.",
  /** hs-cmo added line, 2026-12-18 (content-review.md 4). */
  leadLine: "Unsure about a message? Read this page, then check the job seeker FAQ.",

  signs: {
    id: "signs",
    label: "Warning signs",
    heading: "Signs of a fake job offer",
    intro: "Whoever the recruiter says they are, be careful when you see any of these.",
    items: [
      'You are asked to pay for training, equipment, a background check or "processing" before you start.',
      "You are sent a check and asked to send some of the money back, or asked to transfer money.",
      "The job is offered with no interview, or only a chat conversation on a messaging app.",
      "The pay is far above what the work normally pays, or the role is described only vaguely.",
      "You are asked for your bank details, Social Security number or copies of identity documents at the application stage.",
      "The message comes from a free email address, or from a domain that looks almost right but is not.",
      "You are pushed to answer fast or to keep the offer secret.",
    ] as readonly string[],
  },

  contact: {
    id: "how-we-contact-you",
    label: "How we contact you",
    heading: "How we contact you",
    /** With confirmed domains: the domain sentence; otherwise the fallback paragraph. */
    body: [
      fromFact(
        compliance.recruitingDomains,
        (domains) =>
          `Our recruiters write to you from ${domains}. If a message claims to be from Horizon and comes from any other address, treat it with caution and check it before replying.`,
        "If you are not sure whether a message is from us, do not reply to it. Contact us using the details on our Contact page.",
      ),
    ] satisfies RichText,
    practices: [
      { text: "We interview candidates by phone or video call, never by text chat alone.", confirm: c7("true practice: interviews by phone or video") },
      {
        text: "Every role we recruit for is posted on this site or described to you by a named recruiter before you are asked for anything.",
        confirm: c7("true practice: roles posted or described by a named recruiter"),
      },
    ] as readonly FraudItem[],
    contactLink: { label: "Contact page", href: "/contact" } satisfies Link,
  },

  /** Head of the C7 promise cells (engineer-drafted, pending hs-cmo review). */
  promises: { id: "promises", label: "From Horizon", heading: "What we ask for, and what we never do" },

  never: {
    id: "never",
    label: "Never",
    heading: "What we will never do",
    intro: "Horizon will never:",
    /** The copy wants the fee line to ship first; it still carries [confirm: C7], so it waits for the sponsor. */
    items: [
      { text: "Ask you to pay a fee to apply, be considered or be placed.", confirm: c7("wording: never ask for a fee") },
      { text: "Ask you to buy equipment, send money or cash a check.", confirm: c7("wording: never ask to buy equipment or send money") },
      {
        text: "Ask for your bank details, Social Security number or identity documents before you have an offer.",
        confirm: c7("wording: never ask for bank details, SSN or ID before an offer"),
      },
    ] as readonly FraudItem[],
  },

  mayAsk: {
    id: "may-ask",
    label: "After an offer",
    confirm: c7("what is asked and at what stage"),
    heading: "What we may ask for, and when",
    body: "Once you have accepted an offer, we or your employer may ask for the documents needed to set up your employment. We will tell you what is needed and why.",
  } satisfies Gated & { id: string; label: string; heading: string; body: string },

  check: {
    id: "check",
    label: "Check",
    heading: "How to check a message",
    steps: [
      "Do not reply to the message, click its links or open its attachments.",
      [
        fromFact(
          company.phone,
          () => "Look up our phone number on the Contact page of this site, not in the message.",
          "Find us through the Contact page of this site, not through details in the message.",
        ),
      ],
      "Call or write to us there and ask whether the message and the role are real.",
    ] as readonly RichText[],
  },

  report: {
    id: "report",
    label: "Report",
    /** Row kinds on the report list (engineer-drafted). */
    kinds: { horizon: "Horizon", authority: "Authority", bank: "Your bank" },
    heading: "How to report fraud",
    body: [
      "Tell us if you received a message that claims to be from Horizon and you think it is fake. Send us what you received, including the sender's address, using the contact form",
      fromFact<string>(
        { value: null, confirm: c7("reporting contact") } as Fact<string | null>,
        (contact) => ` or ${contact}`,
        ' and choose "Something else"',
      ),
      ".",
    ] satisfies RichText,
    contactLink: { label: "Contact form", href: "/contact?topic=other" } satisfies Link,
    authorities:
      "You can also report job scams to the U.S. Federal Trade Commission at reportfraud.ftc.gov, and internet fraud to the FBI's Internet Crime Complaint Center at ic3.gov. If you sent money or personal information, contact your bank and report it as soon as you can.",
    /** Government hosts only (prd-compliance.md outbound-link decision). `description` splits `authorities` per link. */
    authorityLinks: [
      { label: "reportfraud.ftc.gov", href: "https://reportfraud.ftc.gov", description: "Report job scams to the U.S. Federal Trade Commission." },
      { label: "ic3.gov", href: "https://www.ic3.gov", description: "Report internet fraud to the FBI's Internet Crime Complaint Center." },
    ] as readonly (Link & { description: string })[],
    bank: {
      title: "Contact your bank",
      description: "If you sent money or personal information, contact your bank and report it as soon as you can.",
    },
  },
} as const;
