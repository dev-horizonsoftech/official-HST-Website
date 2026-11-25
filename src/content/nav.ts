import type { Link } from "./types";

/**
 * Header and footer navigation. Every href is an internal route that exists at
 * launch. No services dropdown (design ruling 2026-11-24).
 */

export const primaryNav: readonly Link[] = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** The one primary action on every page (docs/positioning.md: "Book a call"). */
export const primaryCta: Link = { label: "Book a call", href: "/contact" };

export const header = {
  homeLabel: "Horizon Softech home",
  navLabel: "Primary",
  menuLabel: "Menu",
  closeLabel: "Close",
  mobileMenuTitle: "Site menu",
  skipLink: "Skip to content",
} as const;

export const footer = {
  /** Reused from the Home subhead (docs/copy/home.md). */
  positioning:
    "We help IT leaders choose the right AI work, build it to run in production, and put the engineers in place to keep it running.",
  servicesHeading: "Services",
  companyHeading: "Company",
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ] satisfies Link[],
  legalHeading: "Legal",
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
  ] satisfies Link[],
  navLabel: "Footer",
} as const;
