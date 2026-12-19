import type { EngagementType, Job, RemotePolicy } from "./types";

/**
 * Open and recently closed roles (docs/product/prd-jobs.md, sitemap
 * assumption A1). EMPTY until the sponsor supplies real roles. Never add a
 * sample, example or placeholder role here: tests and the hidden preview
 * route use the labelled fixtures in src/content/preview-content.ts.
 *
 * Add a role with every field; `source` says who supplied it and when. To
 * close a role set `status: "closed"` (the page keeps rendering for links from
 * job boards); to remove it entirely, delete it and add its id to
 * `retiredJobIds` so the id is never reused.
 */
export const jobs: readonly Job[] = [];

/** Ids of roles removed from `jobs`. An id is never reused (validator). */
export const retiredJobIds: readonly string[] = [];

/**
 * Job vocabulary the job components render: option labels and the formats of
 * the location, pay and posted lines (prd-jobs.md "Job card fields").
 * Engineer-drafted from the PRD examples, pending hs-cmo review.
 * Placeholders in braces are filled by src/lib/jobs.ts.
 */
export const jobTerms = {
  engagement: {
    contract: "Contract",
    "contract-to-hire": "Contract-to-hire",
    "direct-hire": "Direct hire",
  } satisfies Record<EngagementType, string>,
  remotePolicy: {
    onsite: "Onsite",
    hybrid: "Hybrid",
    remote: "Remote",
  } satisfies Record<RemotePolicy, string>,
  /** "Remote (U.S.)" */
  remoteAnywhere: "Remote (U.S.)",
  /** "Remote (MI, OH)" */
  remoteStates: "Remote ({states})",
  /** Separator between parts of a line: "Troy, MI · Hybrid". */
  separator: " · ",
  pay: {
    hour: "{range} / hour",
    year: "{range} / year",
  },
  posted: {
    today: "Posted today",
    yesterday: "Posted yesterday",
    days: "Posted {n} days ago",
    /** Older than 30 days: the date itself. */
    date: "Posted {date}",
  },
  updated: {
    today: "Updated today",
    yesterday: "Updated yesterday",
    days: "Updated {n} days ago",
    date: "Updated {date}",
  },
  /** Badge on roles posted or reviewed in the last 7 days. */
  newBadge: "New",
  closedBadge: "Closed",
  /** "Job ID j1001" */
  idLabel: "Job ID",
  /** Sort option labels (prd-jobs.md URL scheme: sort=newest|title). */
  sort: {
    newest: "Newest first",
    title: "Title A to Z",
  },
  /** Option label for remote roles in the state filter. */
  remoteStateOption: "Remote",
} as const;

/**
 * Job board interface copy: search bar, filters, results, pagination and the
 * job detail aside. Wording from docs/copy-v2/jobs.md where it gives one
 * (labels, states, closed notice); the rest is engineer-drafted functional
 * copy pending hs-cmo review. Page copy (h1, leads, FAQ) is in
 * src/content/jobSeekers.ts.
 */
export const jobBoardUi = {
  /** The board block's hatch label on /jobs. */
  board: { id: "open-roles", label: "Open roles" },
  search: {
    label: "Search and filter roles",
    keywords: { label: "Keyword", placeholder: "Job title or skill" },
    location: { label: "State", anyOption: "All states" },
    submit: "Search",
    /** Compact bar (hero floating card). */
    submitCompact: "Search",
  },
  filters: {
    label: "Filter jobs",
    skill: "Skill area",
    type: "Engagement type",
    work: "Work arrangement",
    state: "State",
    anyOption: "All states",
    apply: "Search",
    clearAll: "Clear all filters",
    /** Mobile trigger: "Filters (2)". */
    open: "Filters",
    close: "Close filters",
    /** Sheet footer button: "Show 24 roles". */
    showResults: { one: "Show 1 role", many: "Show {count} roles" },
    showAll: "Show all",
    showFewer: "Show fewer",
    /** Chip remove button: "Remove Contract". */
    remove: "Remove {label}",
    applied: "Applied filters",
  },
  results: {
    heading: "Search results",
    count: { one: "1 open role", many: "{count} open roles" },
    /** "Showing 1–20 of 34" */
    range: "Showing {from} to {to} of {total} roles",
    sortLabel: "Sort by",
    pagination: "Pagination",
    previous: "Previous",
    next: "Next",
    page: "Page {n}",
    loading: "Loading roles",
  },
  empty: {
    filtered: {
      title: "No roles match these filters.",
      body: "",
    },
    none: {
      title: "No roles are posted right now",
      body: "We post roles as employers ask us to fill them, so this list changes. Leave your resume and we will look at it when a role comes in that fits.",
    },
    error: {
      title: "We could not load roles",
      body: "Something went wrong on our side. Try again, or send us your resume and we will be in touch about roles as they open.",
      retry: "Try again",
      resume: { label: "Submit your resume", href: "/jobs/submit-resume" },
    },
  },
  detail: {
    back: "Find jobs",
    /** Accessible name of the fact rail and of the description. */
    factsLabel: "Role facts",
    descriptionLabel: "About the role",
    /** Hero label: "Job ID j1001". */
    heroLabel: "{idLabel} {id}",
    /** Shared notices block under the description (engineer-drafted, pending hs-cmo review). */
    notices: { id: "role-notices", label: "Before you apply", heading: "Notices for this role", eeo: "Equal opportunity" },
    similarLabel: "More roles",
    closeLabel: "Apply",
    facts: {
      location: "Location",
      work: "Work arrangement",
      type: "Engagement type",
      duration: "Duration",
      pay: "Pay",
      skill: "Skill area",
      posted: "Posted",
    },
    sections: {
      overview: "About the role",
      responsibilities: "What you will do",
      requirements: "What you need",
      niceToHave: "Nice to have",
      workAuthorization: "Work authorization",
      client: "Client",
    },
    aside: {
      label: "Apply",
      eyebrow: "This role",
      apply: "Apply",
      copyLink: "Copy link",
      copied: "Link copied",
    },
    closed: {
      title: "This role is closed",
      body: "We are no longer accepting applications for this role. See similar roles below, or send us your resume.",
      similar: "See similar roles",
    },
    similar: "Similar roles",
    /** CloseBand on an open role. */
    applyDoor: "Apply for this role",
    /** h2 of the inline apply section. */
    applyHeading: "Apply for this role",
    /** Mobile StickyAsk bar (prompt at most 32, action at most 16). */
    sticky: { prompt: "Apply for this role", action: "Apply" },
  },
} as const;

/** Every string widened, so pages can pass their own copy in the same shape. */
type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> };

export type JobTerms = Widen<typeof jobTerms>;
export type JobBoardUi = Widen<typeof jobBoardUi>;
