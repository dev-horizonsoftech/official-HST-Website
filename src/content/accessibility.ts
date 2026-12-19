import { fromFact } from "@/lib/content";
import type { Fact, Link, PageMeta, RichText } from "./types";

/**
 * /accessibility (docs/product/prd-compliance.md, copy: docs/copy-v2/compliance.md).
 * The commitment and test method describe the build standard in CLAUDE.md, so
 * they ship. The review date, the "no known problems" result and the contact
 * wait for confirmation; until then the contact form is the route.
 */

const reviewDate: Fact<string | null> = { value: null, confirm: "date of the last accessibility review" };

export const accessibilityPage = {
  meta: {
    title: "Accessibility Statement | Horizon Softech",
    description: "Our commitment to an accessible website, how we test it, known limits and how to report a barrier or ask for another format.",
    path: "/accessibility",
  } satisfies PageMeta,
  eyebrow: "Legal",
  h1: "Accessibility statement",
  lastReviewedLabel: "Last reviewed",
  lastReviewed: reviewDate,

  sections: [
    {
      id: "commitment",
      heading: "Our commitment",
      body: "We want everyone to be able to use this website, including people who use screen readers, keyboards or voice control, and people with low vision or color blindness. We build to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.",
    },
    {
      id: "testing",
      heading: "What we test",
      body: "We test pages with automated accessibility checks, by using the keyboard alone, on a 375 pixel wide screen, and with reduced motion switched on. Every image has a text description. Forms say what went wrong and where.",
    },
    {
      id: "known-limits",
      heading: "Known limits",
      body: [
        fromFact(
          { value: reviewDate.value, confirm: "result of the latest review and its date; if issues are found, list them here instead" },
          (date) => `As of ${date}, we know of no accessibility problems on this site.`,
        ),
      ],
    },
  ] as readonly { id: string; heading: string; body: RichText }[],

  /** v3 (HS-090): accessible name of the Prose section and its contents list. */
  proseLabel: "On this page",

  report: {
    id: "report",
    label: "Report a barrier",
    heading: "Tell us about a barrier",
    body: "If something on this site is hard to use, or you want information in another format, tell us. Say what page you were on and what happened. We will reply and try to fix it or give you the information another way.",
    contact: fromFact<{ email: string; phone: string }>(
      { value: null, confirm: "C2 accessibility contact (email and phone)" },
      (contact) => `Email ${contact.email} or call ${contact.phone}.`,
    ),
    fallbackLink: { label: 'Use the contact form and choose "Something else"', href: "/contact?topic=other" } satisfies Link,
  },
} as const;
