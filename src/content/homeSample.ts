import type { TwoTone } from "./home";
import type { MediaSlotName } from "./media";
import { primaryCta } from "./nav";
import { sampleJobs, sampleSkillAreas, sampleToday } from "./preview-content";
import type { Gated, Job, Link } from "./types";

/**
 * Home sections that carry reference A's testimonials, case study, pricing and
 * insights blocks (docs/design/v2/kora-replica.md section 4a; HS-027).
 *
 * SAMPLE CONTENT. Horizon has no approved quotes, ratings, metrics or open roles
 * yet, so those slots hold text that reads as sample and every such block carries
 * the `"sample content"` note: it shows only in local review mode (HS_REVIEW=1,
 * development only) and never in a production build. Replace the text with real,
 * approved content and delete the note to ship a block. Never write a realistic
 * fake client, quote or number here.
 *
 * Real content (no note): the closing line of the testimonials section, the skill
 * panel's own copy (its areas are gated in skillAreas.ts) and the resources block.
 */
const SAMPLE = "sample content";

/** The reference's stat icons, by meaning. Rendered as lucide icons in the component. */
export type ProofIcon = "growth" | "people" | "handshake" | "money" | "calendar" | "pay";

export type SampleQuote = Gated & {
  quote: string;
  name: string;
  role: string;
};

export type SampleStat = Gated & {
  value: string;
  /** Small glyph after the figure, as in the reference ("%", "x", "+"). */
  suffix: string;
  label: string;
  icon: ProofIcon;
};

/* ------------------------------------------------------------------ */
/* Testimonials                                                         */
/* ------------------------------------------------------------------ */

export const homeTestimonials = {
  id: "testimonials",
  /** The photo panel: oversized title, glass quote card and rating figure. All sample. */
  panel: {
    confirm: SAMPLE,
    title: "Testimonials",
    image: "testimonials" satisfies MediaSlotName,
    feature: {
      quote: "Sample client quote. Replace with a real, approved quote before launch.",
      detail: "Sample supporting line. The client's own approved words go here, with nothing added.",
      name: "Client name",
      role: "Title, company type",
    },
    rating: {
      whole: "0",
      fraction: "0",
      outOf: "/5",
      note: "Sample rating. Replace before launch.",
      /** Accessible name of the figure. */
      label: "Sample rating: 0.0 out of 5",
    },
  },

  /** Three-card accordion. All sample. */
  quotes: {
    confirm: SAMPLE,
    label: "Client quotes",
    /** Accessible name of each card's expand control; {n} is the card number. */
    expandLabel: "Expand quote {n}",
    items: [
      {
        quote: "Sample client quote. Replace with a real, approved quote before launch.",
        name: "Client name",
        role: "Title, company type",
        confirm: SAMPLE,
      },
      {
        quote: "Sample client quote. Replace with a real, approved quote before launch.",
        name: "Client name",
        role: "Title, company type",
        confirm: SAMPLE,
      },
      {
        quote: "Sample client quote. Replace with a real, approved quote before launch.",
        name: "Client name",
        role: "Title, company type",
        confirm: SAMPLE,
      },
    ] satisfies SampleQuote[],
  },

  /** Four-column stat band. All sample. */
  stats: {
    confirm: SAMPLE,
    label: "Sample metrics",
    items: [
      { value: "00", suffix: "x", label: "Sample metric", icon: "growth", confirm: SAMPLE },
      { value: "00", suffix: "%", label: "Sample metric", icon: "people", confirm: SAMPLE },
      { value: "00", suffix: "%", label: "Sample metric", icon: "handshake", confirm: SAMPLE },
      { value: "00", suffix: "+", label: "Sample metric", icon: "money", confirm: SAMPLE },
    ] satisfies SampleStat[],
  },

  /**
   * The reference's founder row, as one line from the Home copy (docs/copy-v2/home.md:
   * hero eyebrow, employer door body) and the dark pill. Real content: ships.
   */
  closing: {
    tagline: "IT staffing and consulting · U.S.",
    line: { lead: "Contract, contract-to-hire or direct hire,", rest: "for the IT role on your requisition." } satisfies TwoTone,
    cta: primaryCta satisfies Link,
  },
} as const;

/* ------------------------------------------------------------------ */
/* Featured role (the reference's case-study bento)                     */
/* ------------------------------------------------------------------ */

const featuredJob: Job = sampleJobs[0];
const featuredArea = sampleSkillAreas.find((area) => area.slug === featuredJob.skillArea);

export const homeFeaturedRole = {
  id: "featured-role",
  /** No real role is flagged as featured yet: the first sample job, review mode only. */
  confirm: SAMPLE,
  job: featuredJob,
  /** Fixed "today" of the fixtures, so the posted line is stable. */
  today: sampleToday,
  eyebrow: "Featured role",
  meta: {
    location: "Location",
    engagement: "Engagement",
    duration: "Duration",
    /** Duration value for a direct-hire role. */
    permanent: "Permanent",
  },
  pay: {
    label: "Pay range",
    /** Suffix after the figure, by pay unit. */
    unit: { hour: "/hr", year: "/yr" },
    none: "On request",
  },
  skills: {
    label: "Skills",
    items: featuredArea ? featuredArea.exampleRoles : [],
    /** Chips shown before the "+n" chip. */
    visible: 3,
    moreLabel: "{n} more skills",
  },
  note: {
    quote: "Sample recruiter note. Replace with real text before launch.",
    name: "Recruiter name",
    ratingLabel: "Sample rating",
  },
  image: "featured" satisfies MediaSlotName,
  cta: { label: "View role" },
} as const;

/* ------------------------------------------------------------------ */
/* Skill panel (the reference's pricing block)                          */
/* ------------------------------------------------------------------ */

/**
 * Copy: docs/copy-v2/home.md section 5. The areas themselves come from
 * skillAreas.ts and keep their own C3 gate, so in production (no confirmed area)
 * the panel renders nothing.
 */
export const homeSkillPanel = {
  id: "skill-areas",
  heading: { lead: "IT skill areas", rest: "we recruit for" } satisfies TwoTone,
  legend: "Choose a skill area",
  /** Line under each area's name; {n} is its number of example roles. */
  roleCount: "{n} example roles",
  detailLabel: "Skill area",
  rolesLabel: "Roles covered",
  cta: primaryCta satisfies Link,
  reassurance: { before: "Roles we recruit for most often. Do not see yours?", accent: "Tell us what you need." },
} as const;

/* ------------------------------------------------------------------ */
/* Resources (the reference's insights block). Real content.            */
/* ------------------------------------------------------------------ */

export type ResourceCard = {
  tag: string;
  meta: string;
  title: string;
  href: string;
  image: MediaSlotName;
  icon: "faq" | "shield";
};

export const homeResources = {
  id: "resources",
  title: "Resources.",
  lead: "Short answers for IT professionals, and how to tell a real recruiter from a scam.",
  cta: { label: "Search jobs", href: "/jobs" } satisfies Link,
  cards: [
    {
      tag: "Job seeker FAQ",
      meta: "Before you apply",
      title: "Short answers to what IT consultants ask us most.",
      href: "/jobs/faq",
      image: "resource-1",
      icon: "faq",
    },
    {
      tag: "Fraud alert",
      meta: "Before you reply",
      title: "How to spot a fake job offer, and what to do about it.",
      href: "/fraud-alert",
      image: "resource-2",
      icon: "shield",
    },
  ] satisfies ResourceCard[],
} as const;
