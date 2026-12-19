import { primaryCta, skillAreasPageIndexable } from "./nav";
import type { Gated, Link, PageMeta } from "./types";

/**
 * Home (v2). Copy: docs/copy-v2/home.md. Layout: docs/design/v2/kora-replica.md
 * section 4 (reference A, section by section). Engagement models, process steps,
 * FAQ items and the request-talent form come from their own content files; this
 * file holds the Home-only words and the order they appear in.
 */

/** A link that is shown only once its fact is confirmed; `fallback` stands in until then. */
export type GatedLink = Link & Gated & { fallback?: Link };

/** A heading set in two tones: `lead` in ink, `rest` in grey (static, not animated). */
export type TwoTone = { lead: string; rest?: string };

export const home = {
  meta: {
    title: "Horizon Softech | U.S. IT Staffing and Consulting",
    description:
      "Horizon Softech places IT professionals in U.S. contract, contract-to-hire and direct-hire roles. Hire IT talent or find your next role.",
    path: "/",
  } satisfies PageMeta,

  /** Read by the Open Graph image and kept in step with the hero h1 (copy section 1). */
  hero: {
    title: "We place IT professionals in U.S. contract and direct-hire roles",
    lead: "Horizon Softech is an IT staffing and consulting firm. Employers bring us the role, we bring candidates. IT professionals bring us their skills and we look for the contract or permanent role to fit.",
    primaryCta,
    secondaryCta: { label: "Find jobs", href: "/jobs" } satisfies Link,
  },

  /**
   * Interim hero content read by HomeHero until Engineer 1 moves it to
   * src/content/homeHero.ts. Delete once HomeHero no longer imports it.
   */
  heroV2: {
    title: {
      plain: "We place IT professionals in U.S.",
      accent: "contract and direct-hire roles.",
    },
    lead: "Employers bring us the role, we bring candidates. IT professionals bring us their skills, and we look for the role to fit.",
    seeker: { prompt: "Looking for work?", label: "Find jobs", href: "/jobs" },
    employer: { label: "Request talent", href: "/hire-talent/request-talent" } satisfies Link,
    illustrationLabel: "Illustration: four people walk up a white ribbon that rises into an arrow.",
    showcaseLabel: "Illustration: a city skyline at dusk, out of focus.",
    card: {
      label: "For employers · Three ways to hire",
      title: "How do you want to hire?",
      link: { label: "How each model works", href: "/hire-talent/engagement-models" } satisfies Link,
    },
    stripLabel: "Engagement models",
  },

  /** 1d. The two doors as reference A's before/after scene (copy section 2, close heading). */
  doors: {
    id: "start-here",
    heading: { lead: "Hiring, or looking?", rest: "Start here." } satisfies TwoTone,
    /** v3 block A (HS-060): the heading's second tone becomes the section label, the first the h2. */
    label: "Start here",
    employer: {
      label: "Employers",
      heading: "Hire IT talent",
      body: "Contract, contract-to-hire or direct hire, for the IT role on your requisition.",
      links: [
        { label: "Engagement models", href: "/hire-talent/engagement-models" },
        {
          label: "Skill areas",
          href: "/hire-talent/skill-areas",
          // Same gate as the page, nav and sitemap (nav.ts): open at MIN_CONFIRMED_SKILL_AREAS confirmed areas.
          ...(skillAreasPageIndexable() ? {} : { confirm: "C3: at least three skill areas confirmed" }),
          fallback: { label: "Request talent", href: "/hire-talent/request-talent" },
        },
        { label: "How we work", href: "/hire-talent/how-we-work" },
      ] satisfies GatedLink[],
    },
    seeker: {
      label: "IT professionals",
      heading: "Find your next IT role",
      body: "Search open U.S. roles, or leave your resume for roles still to come.",
      links: [
        { label: "Search jobs", href: "/jobs" },
        { label: "Submit your resume", href: "/jobs/submit-resume" },
        { label: "Job seeker FAQ", href: "/jobs/faq" },
      ] satisfies GatedLink[],
    },
  },

  /** 2. Stacked model cards. Cards come from engagementModels.ts (copy section 4). */
  models: {
    id: "three-ways-to-hire",
    heading: "Three ways to hire.",
    /** v3 block B section label (HS-060). */
    label: "Engagement models",
    intro: "Pick the model that matches how long you need the person and what you plan to do next.",
    /** Chip list heading on each card: the model's `horizonCarries` (engagement-models page label). */
    carriesLabel: "What Horizon carries",
    /** "{name}" is replaced by the model name. */
    cardLink: { label: "How {name} works", href: "/hire-talent/engagement-models#{slug}" },
  },

  /** 3. Process accordion and photo panel (copy section 6). Steps: hireTalent.ts `process.generic`. */
  process: {
    id: "how-it-works",
    heading: { lead: "From requisition", rest: "to start date" } satisfies TwoTone,
    intro: "You send the brief, we search and shortlist, and you interview and decide. Four steps, and you decide at the end of each.",
    stepLabel: "Step",
    /** v3 block C (HS-060): section label, the tab list's name and the chip under each step. */
    label: "How it works",
    tabsLabel: "Hiring steps",
    chip: "You decide at the end of each one",
    /** Label over the panel's big step number: "{n}" and "{total}" are two-digit. */
    stepOf: "Step {n} of {total}",
    panel: {
      title: "How we work",
      line: "How we fill an IT role, step by step",
      href: "/hire-talent/how-we-work",
    },
  },

  /** Solutions teaser, set as the process section's h3 statement (copy section 9). */
  solutions: {
    statement: {
      lead: "Need a project delivered, not only people?",
      rest: "Horizon also takes on defined IT project work.",
    } satisfies TwoTone,
    link: { label: "Solutions", href: "/solutions" } satisfies Link,
  },

  /** 4. Green panel (copy section 8). */
  seekers: {
    id: "for-it-professionals",
    heading: { lead: "For IT", rest: "professionals" } satisfies TwoTone,
    /** v3 block D section label (HS-060). */
    label: "Job seekers",
    /** `kind` is the row's mono tag in v3 block D (HS-060). */
    rows: [
      {
        label: "Search jobs",
        href: "/jobs",
        icon: "search",
        kind: "Jobs",
        description:
          "Filter contract, contract-to-hire and direct-hire IT roles by skill, location and work arrangement. No account needed.",
      },
      {
        label: "Submit your resume",
        href: "/jobs/submit-resume",
        icon: "resume",
        kind: "Resume",
        description: "Not seeing your role? Send your resume and a few details through one short form. No account needed.",
      },
      {
        label: "Job seeker FAQ",
        href: "/jobs/faq",
        icon: "faq",
        kind: "FAQ",
        description: "Read answers on applying, what happens after you apply, and how to tell if a message is really from Horizon.",
      },
      {
        label: "Recruitment fraud alert",
        href: "/fraud-alert",
        icon: "shield",
        kind: "Safety",
        description:
          "Learn the signs of a fake job offer, how to check a message is really from Horizon, and where to report fraud.",
      },
    ] as const,
    points: [
      { value: "You never pay to be considered or placed.", confirm: "C6: no fee to candidates" },
      { value: "A recruiter reads your resume.", confirm: "C2: who reads submissions" },
      {
        value: "We tell you about the role and the type of client before we put you forward.",
        confirm: "C6: practice",
      },
    ],
    /** The copy's fallback sentence, split across the block's heading and line. */
    blockHeading: "See the role and the pay before you apply.",
    blockLine: "No account needed.",
    cta: { label: "Submit your resume", href: "/jobs/submit-resume" } satisfies Link,
  },

  /** 5. FAQ: questions from hireTalent.ts (employers) and jobSeekers.ts (job seekers). */
  faq: {
    id: "faq",
    heading: "FAQ",
    /** v3 block E section label (HS-060). */
    label: "Questions",
    /** Under the h2 in block E's left column (hs-cmo copy pass, HS-078). */
    blurb: "Answers for employers on how hiring works, and for IT professionals on applying and what comes next.",
    tabs: { employers: "Employers", seekers: "Job seekers" },
    /** Items per tab, as in the reference. */
    perTab: 4,
    contact: {
      prompt: "Still have a question?",
      link: { label: "Contact us", href: "/contact" } satisfies Link,
    },
  },

  /** 6. Final CTA: the request-talent page's own heading, steps and short form. */
  close: {
    id: "request-talent",
    /** v3 block F (HS-060): the request-talent page's eyebrow, h1 and lead, then both doors. */
    label: "Request talent",
  },
} as const;
