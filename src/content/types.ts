/**
 * Content shapes for src/content/*.ts. Flat, serializable, no React, so a CMS
 * (Sanity, later phase) can replace these files without touching components.
 *
 * Unconfirmed facts: every `[confirm: ...]` in docs/copy becomes a `Fact` with a
 * `confirm` note. `confirmed()` in src/lib/content.ts returns the value only
 * when the note is gone, so an unconfirmed fact never renders. To confirm a
 * fact, delete its `confirm` field (and fill `value` if it is null).
 */

/** A fact that renders only once its `confirm` note is removed. */
export type Fact<T> = {
  value: T;
  /** What must be confirmed, and by whom. Present means "do not render". */
  confirm?: string;
  /**
   * Inside RichText only: what renders in place of the value while it is
   * unconfirmed, when simply dropping it would break the sentence (for example
   * capitalization). Must be the copy's own wording with the fact removed.
   */
  fallback?: string;
};

/**
 * The one marked phrase per page (design v2 components.md A7): renders as
 * `Highlight`. At most 4 words, 28 characters.
 */
export type HighlightSegment = { highlight: string };

/**
 * One piece of a sentence: plain text, text that renders only when confirmed,
 * or the page's highlighted phrase.
 */
export type Segment = string | Fact<string | null> | HighlightSegment;

/**
 * Text that may contain unconfirmed pieces. Write segments so the sentence
 * still reads correctly when every unconfirmed segment is dropped.
 */
export type RichText = string | readonly Segment[];

/** Anything that can be hidden as a whole until confirmed (a section, an item). */
export type Gated = {
  /** Present means the whole block is hidden. */
  confirm?: string;
};

export type Link = {
  label: string;
  href: string;
};

export type PageMeta = {
  /** Full document title, under 60 characters. Rendered as-is (no template). */
  title: string;
  /** Under 160 characters. */
  description: string;
  /** Route path, used for the canonical URL and Open Graph url. */
  path: string;
};

export type TitledItem = Gated & {
  title: string;
  body: RichText;
  link?: Link;
  /** ProcessSteps only: a labelled line under the body ("What you get: ..."). */
  note?: { label: string; text: RichText };
};

export type FaqItem = Gated & {
  question: string;
  answer: RichText;
  /** Optional follow-on link under the answer (internal route, or a .gov page on the job seeker FAQ). */
  link?: Link;
};

/** A labelled value (company facts, contact details). */
export type FactItem = {
  label: string;
  value: string | Fact<string | null>;
  /** mailto: or tel: only (standalone rule: no external links). */
  href?: string | Fact<string | null>;
};

export type Address = {
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export type Service = {
  slug: string;
  /** 1-based, sets the index numeral and the HorizonField marker (order / 7). */
  order: number;
  title: string;
  summary: string;
  searchIntent: readonly string[];
  meta: PageMeta;
  h1: string;
  /** The problem in the buyer's words. */
  intro: RichText;
  capabilities: {
    heading: string;
    items: readonly TitledItem[];
  };
  engagement: Gated & {
    heading: string;
    steps: readonly TitledItem[];
  };
  outcomes: {
    heading: string;
    items: readonly string[];
  };
  faq: {
    heading: string;
    items: readonly FaqItem[];
  };
  cta: {
    title: string;
    action: Link;
  };
  /** Talent & Staffing only: link to /careers under the outcomes. */
  candidateLink?: Link;
  /**
   * Design v2 ServiceCard focus terms: exactly 3, each at most 24 characters.
   * Optional until part 2 content lands; the card omits the line without it.
   */
  focusAreas?: readonly string[];
};

/* ------------------------------------------------------------------ */
/* Jobs (docs/product/prd-jobs.md, "Content model")                    */
/* ------------------------------------------------------------------ */

export type EngagementType = "contract" | "contract-to-hire" | "direct-hire";
export type RemotePolicy = "onsite" | "hybrid" | "remote";

export type JobPay = {
  min: number;
  max: number;
  unit: "hour" | "year";
  currency: "USD";
};

export type JobDescription = {
  /** 1 to 3 paragraphs, each max 600 chars. Client described by type only. */
  overview: readonly string[];
  /** 3 to 10 items, each max 200 chars. */
  responsibilities: readonly string[];
  /** 3 to 10 items, each max 200 chars. Must-haves only. */
  requirements: readonly string[];
  /** 0 to 8 items, each max 200 chars. */
  niceToHave: readonly string[];
};

/**
 * One role, as the sponsor supplies it. Never invented: `source` records who
 * supplied it and when, and the validator (tests/unit/jobs.test.ts) fails on
 * an empty one.
 */
export type Job = {
  /** Stable, never reused. "j" + 4 or more digits, e.g. "j1001". */
  id: string;
  /** Kebab-case title + location, max 80 chars, e.g. "sap-mm-analyst-troy-mi". */
  slug: string;
  status: "open" | "closed";
  /** 8 to 80 chars. A real job title. */
  title: string;
  /** A slug in src/content/skillAreas.ts. */
  skillArea: string;
  /** null only when remotePolicy is "remote" with no base location. */
  location: { city: string; state: string } | null;
  remotePolicy: RemotePolicy;
  /** For remote roles: the USPS states the role may be worked from, or "US". */
  remoteEligibility?: readonly string[] | "US";
  engagementType: EngagementType;
  /** Required for contract and contract-to-hire, null for direct-hire. Max 40 chars. */
  duration: string | null;
  pay: JobPay | null;
  /** ISO date (YYYY-MM-DD). Not in the future. */
  postedAt: string;
  /** ISO date of the last check that the role is still open. Defaults to postedAt. */
  reviewedAt?: string;
  /** 80 to 200 chars. Card excerpt and meta description. */
  summary: string;
  description: JobDescription;
  /** Gated (sitemap assumption A5). Max 300 chars. */
  workAuthorization: Fact<string | null>;
  /** Gated. "A regional insurer". Max 60 chars. */
  clientType?: Fact<string | null>;
  /** Not rendered. Who supplied the role and when. Required. */
  source: string;
};

/** A technology area consultants are placed in (shared by Find Jobs and Hire Talent). */
export type SkillArea = Gated & {
  slug: string;
  /** Max 40 chars. */
  name: string;
  /** Max 160 chars. */
  summary: string;
  /** 3 to 8, each max 50 chars. */
  exampleRoles: readonly string[];
};

/** One of the three ways to hire (sitemap assumption A3). */
export type EngagementModel = Gated & {
  slug: EngagementType;
  /** Max 30 chars. */
  name: string;
  /** Max 120 chars. */
  oneLine: string;
  /** Max 160 chars. */
  bestFor: string;
  /** 3 to 5, each max 160 chars. */
  howItWorks: readonly string[];
  /** A practice that still needs confirming is a `Fact` with a `confirm` note. */
  clientCarries: readonly (string | Fact<string>)[];
  horizonCarries: readonly (string | Fact<string>)[];
  typicalTimeline: Fact<string | null>;
  terms: Fact<string | null>;
};

/** An industry Horizon places consultants in. Every item needs sponsor confirmation. */
export type Industry = Gated & {
  slug: string;
  /** Max 28 chars. */
  name: string;
  /** Max 90 chars. */
  line: string;
  /** Up to 4, each max 24 chars. */
  roles?: readonly string[];
  href?: string;
};

/** Legal page body blocks. */
export type LegalListItem = {
  /** Bold lead-in, e.g. "When you contact us." */
  lead?: string;
  text: RichText;
};

export type LegalBlock =
  | { kind: "paragraph"; text: RichText }
  | { kind: "list"; items: readonly LegalListItem[] };

export type LegalSection = {
  id: string;
  heading: string;
  blocks: readonly LegalBlock[];
  /**
   * Inline links: each `label` is a phrase exactly as it appears in this section's text, linked
   * to `href` where it occurs (the text itself is unchanged). Absent phrases link nothing.
   */
  links?: readonly Link[];
};

export type LegalDocument = Gated & {
  meta: PageMeta;
  eyebrow: string;
  h1: string;
  lastUpdated: Fact<string | null>;
  sections: readonly LegalSection[];
};
