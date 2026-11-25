import { fromFact } from "@/lib/content";
import { company, formatAddress } from "./company";
import type { FactItem, Link, PageMeta, RichText, TitledItem } from "./types";

/** Copy: docs/copy/contact.md. Every "Book a call" link lands here. */
export const contact = {
  meta: {
    title: "Contact Horizon Softech | Book a Call",
    description:
      "Tell Horizon Softech what you are trying to fix. A person who does this work reads every request.",
    path: "/contact",
  } satisfies PageMeta,

  eyebrow: "Contact",
  h1: "Tell us what you are trying to fix",
  lead: [
    "A person who does this work reads every request",
    fromFact(company.replyTime, (time) => ` and replies within ${time}`),
    ". No sales sequence.",
  ] satisfies RichText,

  /** Form copy for ContactForm (built in a later ticket). */
  form: {
    id: "form",
    heading: "Send us a note",
    fields: {
      name: { label: "Name", error: "Please enter your name." },
      email: { label: "Work email", error: "Please enter a work email address." },
      company: { label: "Company", error: "Please enter your company." },
      message: {
        label: "What do you need?",
        placeholder:
          "A sentence or two is enough. For example: we want to use AI on claims intake but do not know where to start.",
        error: "Please tell us a little about what you need.",
      },
    },
    submitLabel: "Book a call",
    note: "We will reply by email to agree a time.",
    success: {
      title: "Thank you, we have your note",
      body: [
        "We will reply",
        fromFact(company.replyTime, (time) => ` within ${time}`),
        ".",
        fromFact(company.phone, (phone) => ` If it is urgent, call ${phone.display}.`),
      ] satisfies RichText,
    },
    error: [
      "Something went wrong and your note did not send. Try again",
      fromFact(company.email, (email) => `, or email ${email}`),
      ".",
    ] satisfies RichText,
    /**
     * Shown when the note is valid but form delivery is not switched on yet
     * (src/lib/forms/deliver.ts). Engineer-drafted, pending hs-cmo review.
     */
    notLive: [
      "Our contact form is not switched on yet, so your note has not been sent.",
      fromFact(company.email, (email) => ` Please email ${email} instead.`),
    ] satisfies RichText,
    /** mailto: fallback under the error and not-live messages; renders only once the address is confirmed. */
    directEmail: {
      label: company.email,
      href: fromFact(company.email, (email) => `mailto:${email}`),
    },
    /** Engineer-drafted (design pages.md 9: success panel link), pending hs-cmo review. */
    successLink: { label: "Back to home", href: "/" } satisfies Link,
    consent: {
      text: "We use your details only to reply to you. See our",
      link: { label: "Privacy Policy", href: "/privacy" } satisfies Link,
    },
  },

  /** FactList items; unconfirmed values do not render. The page reads correctly with only the form. */
  details: {
    id: "details",
    heading: "Other ways to reach us",
    items: [
      {
        label: "Headquarters",
        value: fromFact(company.headquarters, (address) => `${company.name}, ${formatAddress(address)}`),
      },
      {
        label: "Phone",
        value: fromFact(company.phone, (phone) => phone.display),
        href: fromFact(company.phone, (phone) => phone.href),
      },
      {
        label: "Email",
        value: company.email,
        href: fromFact(company.email, (email) => `mailto:${email}`),
      },
      {
        label: "India",
        value: fromFact(company.india, (india) => india.address ?? india.label),
      },
    ] satisfies FactItem[],
  },

  whatHappens: {
    id: "what-happens",
    heading: "What happens next",
    steps: [
      { title: "A person reads your note.", body: "Not an auto-responder, not a sales queue." },
      {
        title: "We reply to agree a time.",
        body: [{ value: "Usually a 30-minute call.", confirm: "call length" }],
      },
      {
        title: "On the call, we ask questions.",
        body: "If we are not the right firm, we will say so and point you somewhere useful.",
      },
    ] satisfies TitledItem[],
  },

  careersLine: { label: "Looking for a job? See careers.", href: "/careers" } satisfies Link,
} as const;
