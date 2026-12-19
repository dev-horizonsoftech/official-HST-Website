import type { Gated, Link, PageMeta, RichText } from "./types";

/**
 * Solutions: one secondary page, four offering blocks. Copy:
 * docs/copy-v2/solutions.md. PRD: docs/product/prd-solutions.md.
 *
 * Every block is gated on C17 (the sponsor names which offerings Horizon has
 * delivered as a project, not as staff, in the last 24 months). A block that
 * is not confirmed disappears. With zero confirmed blocks the page returns 404
 * and is dropped from nav, footer and sitemap; the PRD's redirect of
 * /solutions to /hire-talent for that case is a sponsor call at launch, not
 * automatic. No platform names, partnerships, metrics, "AI-first" or
 * "AI-powered"; "solutions" appears only as the page name.
 */

export type SolutionId = "ai" | "data" | "cloud" | "software";

export type Solution = Gated & {
  id: SolutionId;
  /** Max 50. */
  name: string;
  /** Max 160: the buyer's situation. */
  problem: string;
  /** 3 to 5, each max 120. */
  whatWeDo: readonly string[];
  /** Max 160: the deliverable. */
  youGet: string;
};

const C17 = "C17: this offering was sold as a project in the last 24 months";

export const solutions = {
  meta: {
    title: "IT Project Work and Consulting | Horizon Softech",
    description:
      "Horizon Softech also takes on defined IT projects alongside staffing. Tell us the problem and we will say whether a project or a placement fits.",
    path: "/solutions",
  } satisfies PageMeta,

  eyebrow: "Solutions",
  h1: "Need a project delivered, not only people?",
  /** hs-cmo content-review.md (2026-12-18): project work beside staffing. */
  lead: [
    {
      value:
        "Some work needs a delivered result, not only people. Tell us the outcome and we scope it with you before anything starts.",
      confirm: "C17: Horizon delivers defined project work today",
    },
  ] satisfies RichText,
  /** Accessible name of the in-page jump links (visible blocks only). */
  jumpLabel: "On this page",

  /** v3 RowList head over the project types (each row gated on C17). */
  projects: { id: "project-types", label: "Project types", title: "Projects we take on" },

  /**
   * The project template (hs-cmo: who it is for, what you have at the end, how we engage, what
   * changes). It describes how Horizon runs projects, so it waits on C17 as a whole.
   */
  template: {
    id: "project-template",
    label: "Project work",
    title: "What a project with us looks like",
    confirm: "C17: how Horizon runs project work",
    cells: [
      { label: "Who it is for", title: "Heads of IT with a defined project and not enough people to run it." },
      { label: "What you have at the end", title: "A written scope you agree before work starts, and a plan you can read." },
      { label: "What changes", title: "You see what is delivered at each stage and decide whether to continue." },
    ],
  },

  items: [
    {
      id: "ai",
      name: "AI consulting and engineering",
      problem: "You have more AI ideas than budget, or a demo that worked and that nobody trusts in production yet.",
      whatWeDo: [
        "Review your data, systems and team to see which AI projects are realistic",
        "Rank the ideas by value and effort, and say which to drop",
        "Build one workflow at a time, tested on your own examples",
        "Set limits, monitoring and human review where the risk calls for it",
      ],
      youGet:
        "A ranked project list with reasons, or a working application in your environment with a test set, documentation and a runbook.",
      confirm: C17,
    },
    {
      id: "data",
      name: "Data engineering and analytics",
      problem:
        "Two reports show two different numbers, a data feed broke and nobody noticed, or the data a project needs is not organized.",
      whatWeDo: [
        "Build pipelines from your business systems, with monitoring on every load",
        "Organize the data so analysts can answer questions without engineering help",
        "Define each business metric once, so every report uses the same number",
        "Add checks that flag missing, late or odd data before it spreads",
      ],
      youGet:
        "Pipelines running in production, a documented data model and metric definitions, and dashboards for the first business area.",
      confirm: C17,
    },
    {
      id: "cloud",
      name: "Cloud and application modernization",
      problem: "The system that runs a critical process is costly to change, hard to staff and riskier every year.",
      whatWeDo: [
        "Inventory your systems and rank them by risk and payoff",
        "Move workloads one at a time, with a way back at every step",
        "Rebuild aging applications piece by piece on a stack you can maintain",
        "Put automated build, release and monitoring in place",
      ],
      youGet:
        "Systems on a platform you can maintain and staff, runbooks your team uses, and a ranked plan for what is left to move.",
      confirm: C17,
    },
    {
      id: "software",
      name: "Custom software development",
      problem: "Off-the-shelf tools do not fit how your teams work, and the workarounds are costing time.",
      whatWeDo: [
        "Agree the workflow and how success will be measured before building",
        "Show working software early, so you can try it with real cases",
        "Test it against real examples from your work",
        "Document it and hand over the code",
      ],
      youGet:
        "Software built around your workflow, with the code, the documentation and a handover session for your team.",
      confirm: C17,
    },
  ] satisfies Solution[],

  howProjectsRun: {
    id: "how-projects-run",
    label: "How we engage",
    heading: "How a project runs",
    tabsLabel: "Project steps",
    stepOf: "Step {n} of {total}",
    confirm: "C17: how Horizon runs project work",
    steps: [
      { title: "Scope", body: "We agree one problem, what done looks like and how it will be measured." },
      { title: "Build", body: "You see working software early and often, in your environment." },
      { title: "Test", body: "We check the result against real examples and agree what happens when it is wrong." },
      { title: "Hand over", body: "We document it, train your team and leave you able to run it." },
    ],
  },

  staffOrProject: {
    id: "staff-or-project",
    label: "Staff or project",
    heading: "Staff or project?",
    body: "If you are not sure, tell us the problem and we will say which one fits.",
    cells: [
      {
        label: "People",
        title: "You direct the work",
        body: "If you know the skills you need and want to direct the work, you want people: see how we hire for IT roles.",
        links: [{ label: "Hire IT talent", href: "/hire-talent" }],
      },
      {
        label: "Project",
        title: "You need a result",
        body: "If you know the result you need and want someone to carry the work, you want a project.",
        links: [{ label: "Talk to us about a project", href: "/contact?topic=project" }],
      },
    ] satisfies { label: string; title: string; body: string; links: readonly Link[] }[],
  },

  close: {
    id: "close-title",
    label: "Get started",
    heading: "Have a project in mind?",
    body: "Tell us the problem. We will say whether we can help, including when the answer is no.",
    cta: { label: "Discuss a project", href: "/contact?topic=project" } satisfies Link,
  },
} as const;
