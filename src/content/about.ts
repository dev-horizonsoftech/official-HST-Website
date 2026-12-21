import { fromFact } from "@/lib/content";
import { company, formatAddress } from "./company";
import type { TwoTone } from "./home";
import type { MediaSlotName } from "./media";
import type { FactItem, Gated, Link, PageMeta, RichText, TitledItem } from "./types";

/**
 * About. Copy: docs/copy-v2/company.md, "/about". PRD: docs/product/prd-company.md.
 * Layout: reference A's About page (kora-replica.md, HS-052): hero, the story block,
 * values, team, resources, final CTA. Facts only from company.ts.
 *
 * The story block's quote mark, signature line and logo ticker are SAMPLE content
 * (`confirm: "sample content"`): shown only in local review mode, never in a
 * production build. Replace with real, approved content and delete the note to ship.
 * Never write a realistic fake person, quote or client here.
 */
const SAMPLE = "sample content";

export const about = {
  meta: {
    title: "About Horizon Softech | IT Staffing and Consulting",
    description:
      "Who Horizon Softech is: an IT staffing and consulting firm that places professionals in contract, contract-to-hire and direct-hire roles.",
    path: "/about",
  } satisfies PageMeta,

  /** 33 characters, the reference h1's length, so it sets on two lines at 1440 and 1905 (sponsor 2026-12-21). */
  h1: "IT staffing for modern U.S. teams",
  lead: [
    "Horizon Softech is an IT staffing and consulting firm",
    { value: " in the United States", confirm: "C4: U.S. headquarters" },
    ". We place IT professionals in contract, contract-to-hire and direct-hire roles with U.S. employers, and we take on defined IT projects alongside.",
  ] satisfies RichText,

  /** Hero photo and the trust row's spoken label (the row lists the engagement models, as on Home). */
  hero: {
    /** v3 PageHero section label (pages.md 1.2). */
    label: "About",
    image: "about-hero" satisfies MediaSlotName,
    trustLabel: "Engagement models",
  },

  /**
   * v3 About (HS-090; pages.md section 2; hs-cmo content-review.md section 3): the staffing
   * story as the night statement, then the two audiences, what we do, the facts and the close.
   * Values and leadership bios are left out until the sponsor supplies real ones.
   */
  intro: {
    id: "about-story",
    /** The origin sentence is company history (C8); until confirmed, the plain fact reads instead. */
    statement: [
      {
        value:
          "Horizon Softech started by placing IT professionals with U.S. employers. That work taught us how IT teams hire, and where a hire goes wrong.",
        confirm: "C8: company history; that placement work is how Horizon started",
        fallback:
          "Horizon Softech places IT professionals with U.S. employers, in contract, contract-to-hire and direct-hire roles.",
      },
    ] satisfies RichText,
    line: [
      "Today we place IT professionals",
      { value: ", and we take on defined IT projects", confirm: "C17: Horizon delivers project work today" },
      ". Employers bring us the role. IT professionals bring us their skills.",
    ] satisfies RichText,
  },

  /**
   * The About page in the reference About page's design (sponsor 2026-12-19;
   * .gstack/browse-reports/2026-12-19-armory-about/spec.md): light hero with the photo strip,
   * the intro (`intro` above) over four dial cells, the mission grid, "work with us", then the
   * client wall, FAQ and close. Every figure goes through the strict gate; no figure, rating,
   * certification, name or title is invented.
   */
  strip: {
    /** Accessible names of the strip's pause control. */
    pause: { pause: "Pause photo motion", play: "Play photo motion" },
  },

  /** Four dial cells: the four hiring steps (hireTalent.ts `process.generic`), under a visually hidden h2. */
  ways: {
    id: "about-ways-title",
    title: "How hiring with us works",
  },

  mission: {
    id: "about-mission-title",
    label: "What we do",
    title: "Hiring that starts with the role",
    lead: "We place IT professionals in contract, contract-to-hire and direct-hire roles with U.S. employers. Every search starts with the role you describe.",
    /** Column 2: the client chips' label (sample marks, demo only, through clientWallEntries) and its text. */
    clientsLabel: "Clients",
    audiences: "Employers bring us the role. IT professionals bring us their skills.",
    /** Column 2 figure: the founding year, only once company.ts confirms it. */
    founded: { value: fromFact(company.foundingYear, (year) => String(year)), note: "The year Horizon Softech was founded." },
    /** Column 3: the number of engagement models shown (engagementModels.ts), its text and bar label. */
    modelsText: "Contract, contract-to-hire or direct hire. You choose how long you need the person.",
    modelsBar: "Engagement models",
    /** Column 4, night: the request line and the door. */
    ctaText: "Tell us the role, the location and the start date.",
    cta: { label: "Request talent", href: "/hire-talent/request-talent" } satisfies Link,
    /** The long paragraph under the grid: only its confirmed sentences render (C8, C17). */
    body: [
      {
        value:
          "What has stayed the same is the job: understand the role properly, find someone who can do it, and be straight with both sides.",
        confirm: "C8: company history; the founding year and any milestones come from the sponsor",
      },
    ] satisfies RichText,
  },

  /**
   * "Work with us": the reference's team grid used as a hiring block. The portraits are sample
   * imagery behind `useReferenceImages` (media.ts `aboutPictures`): decorative, no names, no
   * titles, nothing that presents them as Horizon's staff.
   */
  workWithUs: {
    id: "about-work-title",
    label: "Work with us",
    title: "Find your next IT role",
    lead: "We recruit IT professionals for contract, contract-to-hire and direct-hire roles with U.S. employers.",
    ctaText: "Search open roles, or send us your resume. One short form, no account.",
    cta: { label: "Find jobs", href: "/jobs" } satisfies Link,
  },

  /** Section label of the facts block and the close band. */
  factsLabel: "Company",
  closeLabel: "Get started",

  /**
   * Our story, in the reference's founder-note construction: heading, a cream card
   * (statement, paragraphs) beside a tall photo, two photos below, a figure row,
   * then the company facts.
   */
  story: {
    id: "story",
    /** Too short to split into two tones; renders in one tone. */
    heading: { lead: "Our story" } satisfies TwoTone,
    /** The body's first sentence. It is also the copy's fallback, so it always shows. */
    statement:
      "Horizon places IT professionals with U.S. employers, in contract, contract-to-hire and direct-hire roles.",
    /** The rest of the body, one paragraph per gated sentence. */
    paragraphs: [
      [
        {
          value: "It also takes on project work for clients who want a result rather than headcount.",
          confirm: "C17: Horizon delivers project work today",
        },
      ],
      [
        {
          value:
            "What has stayed the same is the job: understand the role properly, find someone who can do it, and be straight with both sides.",
          confirm: "C8: company history; the founding year and any milestones come from the sponsor",
        },
      ],
    ] satisfies RichText[],
    images: {
      beside: "about-story-1",
      below: ["about-story-2", "about-story-3"],
    } satisfies { beside: MediaSlotName; below: readonly MediaSlotName[] },
    /** SAMPLE: the quote mark, signature line and logo ticker of the reference's card. */
    note: {
      confirm: SAMPLE,
      signature: "Sample name, Title",
      logos: ["Sample logo", "Sample logo", "Sample logo", "Sample logo", "Sample logo", "Sample logo"],
    } satisfies Gated & { signature: string; logos: readonly string[] },
  },

  /**
   * Figure row: figure plus a short label. Founded is gated (C4); engagement models
   * always shows; the skill-area count shows once 3+ areas are confirmed (C3). The two
   * counts are computed in aboutStats.ts.
   */
  stats: {
    founded: { label: "Founded", value: fromFact(company.foundingYear, (year) => String(year)) } satisfies FactItem,
    modelsLabel: "Engagement models",
    skillAreasLabel: "Skill areas",
  },

  /** Company facts under the figure row. Every row is gated; with none shown the block does not render. */
  facts: {
    heading: "At a glance",
    items: [
      { label: "Legal name", value: company.legalName },
      { label: "Headquarters", value: fromFact(company.headquarters, formatAddress) },
      {
        label: "Phone",
        value: fromFact(company.phone, (phone) => phone.display),
        href: fromFact(company.phone, (phone) => phone.href),
      },
      { label: "India", value: fromFact(company.india, (india) => india.address ?? india.label) },
    ] satisfies FactItem[],
  },

  principles: {
    id: "principles",
    heading: "We build on trust, and here is what that means",
    intro: "Trust is a set of habits you can check. These are ours.",
    items: [
      {
        title: "We tell candidates the facts",
        body: "Before we put someone forward, we tell them about the role and the type of client.",
        confirm: "C6: recruiting practice as it is done today",
      },
      {
        title: "We answer every request",
        body: "Every employer request and every application gets a reply from a person.",
        confirm: "C2: reply practice",
      },
      {
        title: "We post real roles",
        body: "Every role on this site is a real requisition from a real employer. We close roles that are filled.",
        confirm: "C1: job owner and review cadence",
      },
      {
        title: "We say what we cannot do",
        body: "If we cannot fill a role or cannot help, we say so early.",
        confirm: "C6: recruiting practice as it is done today",
      },
    ] satisfies TitledItem[],
  },
} as const;
