import { primaryCta } from "./nav";
import type { Gated, Link } from "./types";

const SAMPLE = "sample content";

export type CardStat = Gated & { value: string; label: string };
export type CardLogo = Gated & { text: string };

/**
 * Home hero, the pinned statement and the dwell (kora-replica.md sections 1a to 1c).
 * Copy: docs/copy-v2/home.md section 1 and the spec's section 4 table. Owner: Engineer 1.
 * The trust row uses the engagement-model names from engagementModels.ts (gated there).
 */
export const homeHero = {
  /** h1, one sentence. */
  title: "We place IT professionals in U.S. contract and direct-hire roles",
  lead: "Horizon Softech is an IT staffing and consulting firm. Employers bring us the role, we bring candidates.",
  /** Green pill (employer door). */
  primary: primaryCta,
  /** Text link with arrow (seeker door). */
  secondary: { label: "Find jobs", href: "/jobs" } satisfies Link,
  /** Accessible name of the trust row. */
  trustLabel: "Engagement models",
  /**
   * Floating cream card, bottom right (the reference's case-study card). The whole
   * card is one link to the job board.
   */
  card: {
    /** No separate accessible name: HomeHero builds it from the strings below, as shown. */
    href: "/jobs",
    /** Dark chip at the top of the text tile. */
    chip: "Open roles",
    /** One short line (docs/copy-v2/home.md, two doors, seeker body). */
    line: "Search open U.S. roles, or leave your resume for roles still to come.",
    /**
     * Figure and two-line label of the bottom row. SAMPLE CONTENT (kora-replica.md
     * section 4a): review mode only, never in a production build. The real value is
     * meant to become the open-role count once roles are published in jobs.ts.
     */
    stat: { value: "00", label: "Sample metric", confirm: SAMPLE } satisfies CardStat,
    /** Bottom row label when the stat is hidden (production), so the row is never empty. */
    fallback: "Search jobs",
    /** Client logo on the photo. SAMPLE CONTENT: review mode only; nothing on the photo in production. */
    logo: { text: "Sample logo", confirm: SAMPLE } satisfies CardLogo,
  },
  /** Pinned statement over the blurred photo (section 1b). */
  statement:
    "Employers bring us the role. IT professionals bring us their skills. We bring them together on contract, contract-to-hire or direct hire terms. We don't just pass resumes along, we match each person to the role.",
} as const;

/**
 * Home hero v3, night, with the reference hero's own animation (HS-057;
 * docs/design/v3/direction.md sections 5, 6 and 8). Read by NightHero.
 * The open-roles card (`homeHero.card` above) is not shown in this hero
 * (hs-cdo's ruling); its content stays for later use.
 */
export const nightHero = {
  /**
   * h1. PROPOSAL awaiting the sponsor (hs-cmo, 2026-12-14; direction.md section 10).
   * Current approved h1, kept as the alternative:
   * title: "We place IT professionals in U.S. contract and direct-hire roles",
   */
  title: "IT professionals for U.S. teams",
  lead: homeHero.lead,
  /** Employer door, icon block on the left. */
  primary: homeHero.primary,
  /** Seeker door, the mirrored pair (icon block on the right). */
  secondary: homeHero.secondary,
  /** Accessible name of the moving strip of engagement-model names. */
  stripLabel: "Engagement models",
  /** The single control for the video and the strip (aria-label per state). */
  pause: { pause: "Pause background motion", play: "Play background motion" },
  /** Scroll-filled statement below the hero (direction.md section 8, S1). */
  statement: homeHero.statement,
  /** The paragraph under the statement in block A, two lines at 1440 (hs-cmo copy pass, HS-078). */
  statementLine:
    "You tell us what the role needs: skills, location and start date. We bring you candidates whose skills fit, and you decide who starts.",
} as const;
