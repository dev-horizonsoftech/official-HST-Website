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

/** One piece of a sentence: plain text, or text that renders only when confirmed. */
export type Segment = string | Fact<string | null>;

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
};

export type FaqItem = Gated & {
  question: string;
  answer: RichText;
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
};

export type Job = {
  slug: string;
  title: string;
  location: string;
  type: string;
  /** ISO date, used for newest-first sort. */
  postedAt: string;
  summary: string;
  responsibilities: readonly string[];
  requirements: readonly string[];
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
};

export type LegalDocument = Gated & {
  meta: PageMeta;
  eyebrow: string;
  h1: string;
  lastUpdated: Fact<string | null>;
  sections: readonly LegalSection[];
};
