import type { Link, RichText } from "./types";

/** 404 and error screens. Copy: docs/copy-v2/system.md, "Not found" and "Error pages". */
export const notFound = {
  eyebrow: "404",
  /** h1, and the document title through the root template ("Page not found | Horizon Softech"). */
  title: "Page not found",
  lead: "That page does not exist or has moved. Try one of these." satisfies RichText,
  links: [
    { label: "Hire talent", href: "/hire-talent" },
    { label: "Find jobs", href: "/jobs" },
    { label: "Contact us", href: "/contact" },
    { label: "Home", href: "/" },
  ] satisfies Link[],
} as const;

export const errorPage = {
  eyebrow: "Error",
  title: "Something went wrong",
  lead: "We could not load this page. Try again, or go to the home page.",
  retryLabel: "Try again",
  homeLink: { label: "Home", href: "/" } satisfies Link,
  /** Visually hidden loading text. */
  loading: "Loading",
} as const;
