import { isReviewMode, shown } from "@/lib/content";
import { compliance } from "./compliance";
import { MIN_CONFIRMED_SKILL_AREAS, skillAreas } from "./skillAreas";
import { solutions } from "./solutions";
import type { Link } from "./types";

/**
 * Header and footer navigation (docs/copy-v2/system.md; docs/product/sitemap.md,
 * "Primary navigation" and "Footer structure"). Every href is an internal route.
 *
 * Gated links: "Skill areas" needs 3 confirmed skill areas (C3) and
 * "Solutions" needs one confirmed offering (C17). In local review mode
 * (src/lib/content.ts) both show so the sponsor can reach the pages.
 */

/** True when /hire-talent/skill-areas exists (3+ confirmed areas, or review mode). */
export function skillAreasPageExists(): boolean {
  return isReviewMode() || shown(skillAreas).length >= MIN_CONFIRMED_SKILL_AREAS;
}

/** True when /solutions exists (1+ confirmed offering, or review mode). */
export function solutionsPageExists(): boolean {
  return isReviewMode() || shown(solutions.items).length > 0;
}

/** Strict versions for the sitemap: review mode never adds a URL. */
export function skillAreasPageIndexable(): boolean {
  return shown(skillAreas).length >= MIN_CONFIRMED_SKILL_AREAS;
}
export function solutionsPageIndexable(): boolean {
  return shown(solutions.items).length > 0;
}

export type NavItem = Link & {
  /** Dropdown on desktop, accordion in the mobile menu. The top label also links to `href`. */
  children?: readonly Link[];
};

const hireTalentLinks: readonly Link[] = [
  { label: "Overview", href: "/hire-talent" },
  { label: "Engagement models", href: "/hire-talent/engagement-models" },
  ...(skillAreasPageExists() ? [{ label: "Skill areas", href: "/hire-talent/skill-areas" }] : []),
  { label: "How we work", href: "/hire-talent/how-we-work" },
  { label: "Request talent", href: "/hire-talent/request-talent" },
];

const findJobsLinks: readonly Link[] = [
  { label: "Search jobs", href: "/jobs" },
  { label: "Submit your resume", href: "/jobs/submit-resume" },
  { label: "Job seeker FAQ", href: "/jobs/faq" },
  { label: "Recruitment fraud alert", href: "/fraud-alert" },
];

/** v2 primary navigation with dropdown children. */
export const navItems: readonly NavItem[] = [
  { label: "Hire Talent", href: "/hire-talent", children: hireTalentLinks },
  { label: "Find Jobs", href: "/jobs", children: findJobsLinks },
  ...(solutionsPageExists() ? [{ label: "Solutions", href: "/solutions" }] : []),
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** Top-level links only (the header renders these until it gains dropdowns from `navItems`). */
export const primaryNav: readonly Link[] = navItems.map(({ label, href }) => ({ label, href }));

/**
 * The night header bar's links (HS-076; direction.md 7a): the four primary destinations,
 * moved from the Home hero's index into the bar. Shown at 1024 and up; the menu holds them below.
 */
export const nightHeaderNav = { label: "Primary", links: primaryNav } as const;

/** The one primary action on every page (sitemap.md PM decision 8). Stays visible on mobile. */
export const primaryCta: Link = { label: "Request talent", href: "/hire-talent/request-talent" };

/** Header text link beside the button; moves into the mobile menu. */
export const headerContactLink: Link = { label: "Contact", href: "/contact" };

export const header = {
  homeLabel: "Horizon Softech, home",
  navLabel: "Primary",
  /** Dropdown trigger accessible name: "{label} menu". */
  dropdownLabel: "{label} menu",
  menuLabel: "Open menu",
  closeLabel: "Close menu",
  mobileMenuTitle: "Main menu",
  skipLink: "Skip to main content",
} as const;

/** A labelled group of links: a footer column or a menu column. `heading` is set as a mono label. */
export type FooterColumn = { id: string; heading: string; links: readonly Link[] };

const companyLinks: readonly Link[] = [
  { label: "About", href: "/about" },
  ...(solutionsPageExists() ? [{ label: "Solutions", href: "/solutions" }] : []),
  { label: "Contact", href: "/contact" },
  { label: "Consultants on assignment", href: "/contact?topic=consultant" },
];

/** Legal bar, one row, in this order (system.md). */
const legalBar: readonly Link[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "EEO and Accommodation", href: "/eeo" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Recruitment Fraud", href: "/fraud-alert" },
];

const tagline = "IT staffing and consulting for U.S. employers and IT professionals.";

/** Legal links not already in a column (the fraud alert sits under Find Jobs). */
const legalInColumns = legalBar.filter((link) => !findJobsLinks.some((job) => job.href === link.href));

export const footer = {
  tagline,
  /** v1 key the current footer reads; same text as `tagline`. */
  positioning: tagline,
  /**
   * The night footer's three columns under mono labels (direction.md 9.0 G, HS-059).
   * Every footer link of HS-050 is kept: the legal bar joins the Company column.
   */
  columns: [
    { id: "footer-hire-talent", heading: "Hire Talent", links: hireTalentLinks },
    { id: "footer-find-jobs", heading: "Find Jobs", links: findJobsLinks },
    { id: "footer-company", heading: "Company", links: [...companyLinks, ...legalInColumns] },
  ] satisfies FooterColumn[],
  /**
   * Contact block: each row from company.ts and hidden until confirmed
   * (legal name falls back to company.name). LinkedIn joins once
   * company.social holds a confirmed URL (C15).
   */
  contactHeading: "Contact",
  /** EEO one-liner above the legal bar on every page (src/content/compliance.ts; the line is gated on counsel C5). */
  eeo: { line: compliance.eeo.footerLine, link: compliance.eeo.footerLink },
  legalBar,
  /** "© {year} {legal name}"; legal name gated (C4), falls back to company.name. */
  copyrightSymbol: "©",
  navLabel: "Footer",

  /* v1 keys the current SiteFooter reads, kept until it switches to `columns` and `legalBar`. */
  servicesHeading: "Hire Talent",
  companyHeading: "Company",
  company: companyLinks,
  legalHeading: "Legal",
  legal: legalBar,
} as const;

/**
 * The night header's full-screen menu (direction.md section 7 and 9.0 H, HS-058): the
 * statement on the left panel, two link columns under mono labels on the light panel.
 */
export const nightMenu = {
  statement: tagline,
  groups: [
    {
      id: "menu-pages",
      heading: "Pages",
      links: [
        { label: "Hire Talent", href: "/hire-talent" },
        { label: "Find Jobs", href: "/jobs" },
        ...(solutionsPageExists() ? [{ label: "Solutions", href: "/solutions" }] : []),
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      id: "menu-more",
      heading: "More",
      links: [
        { label: "Submit your resume", href: "/jobs/submit-resume" },
        { label: "Job seeker FAQ", href: "/jobs/faq" },
        { label: "Recruitment fraud alert", href: "/fraud-alert" },
        { label: "Privacy Policy", href: "/privacy" },
      ],
    },
  ] satisfies FooterColumn[],
} as const;

export type NightMenuContent = { statement: string; groups: readonly FooterColumn[] };
