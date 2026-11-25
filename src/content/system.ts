import type { Link, RichText } from "./types";

/**
 * Copy for the 404 and error screens. docs/copy has none, so this is
 * engineer-drafted functional copy in the site voice, pending hs-cmo review.
 */
export const notFound = {
  eyebrow: "404",
  title: "There is nothing at this address",
  lead: "The link may be old or mistyped. These pages will get you where you were going." satisfies RichText,
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ] satisfies Link[],
} as const;

export const errorPage = {
  eyebrow: "Error",
  title: "This page did not load",
  lead: "Something went wrong on our side. Try again, or go back to the home page.",
  retryLabel: "Try again",
  homeLink: { label: "Home", href: "/" } satisfies Link,
} as const;
