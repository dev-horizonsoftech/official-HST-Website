import type { SkillArea } from "./types";

/**
 * IT skill areas Horizon recruits for, shared by Find Jobs and Hire Talent.
 * Copy: docs/copy-v2/hire-talent.md, "skillAreas.ts: proposed list".
 *
 * Every entry is a proposal from the roles the old site listed and ships only
 * when the sponsor confirms it (content request C3): delete its `confirm` note.
 * With fewer than three confirmed, /hire-talent/skill-areas returns 404 and is
 * absent from nav, footer and sitemap, and the overview's skill section hides.
 * AI and machine learning is left off on purpose: no placement evidence.
 *
 * A job may reference an unconfirmed area; its name then shows only on that
 * job and in the job filters (the job itself is the evidence).
 */
const C3 = "C3: sponsor accepts, edits or deletes this skill area and its example roles";

export const skillAreas: readonly SkillArea[] = [
  {
    slug: "software-development",
    name: "Software development",
    summary: "Developers who build and maintain business applications, from back-end services to web front ends.",
    exampleRoles: ["Java/J2EE developer", ".NET developer", "Full-stack developer", "Application developer", "Database developer"],
    confirm: C3,
  },
  {
    slug: "data-analytics",
    name: "Data, BI and analytics",
    summary: "People who move, model and report on business data so teams can make decisions from it.",
    exampleRoles: [
      "Oracle BI (OBIEE) developer",
      "SSRS report developer",
      "BI developer",
      "Data analyst",
      "Data engineer",
      "ETL developer",
    ],
    confirm: C3,
  },
  {
    slug: "erp-enterprise-platforms",
    name: "ERP and enterprise platforms",
    summary: "Analysts and developers for the large business platforms that run finance, supply chain and operations.",
    exampleRoles: ["SAP MM analyst", "SAP WM analyst", "SAP PM analyst", "Pega PRPC developer", "ERP business analyst"],
    confirm: C3,
  },
  {
    slug: "engineering-tools",
    name: "Engineering and test tooling",
    summary: "Software people for engineering and manufacturing teams: test systems, automation and tooling.",
    exampleRoles: [
      "Test equipment software developer",
      "Automation engineer",
      "Tooling software engineer",
      "Manufacturing systems analyst",
    ],
    confirm: C3,
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud and infrastructure",
    summary: "Engineers who build, run and support the systems and networks that applications sit on.",
    exampleRoles: ["Cloud engineer", "DevOps engineer", "Systems administrator", "Network engineer", "Infrastructure support analyst"],
    confirm: C3,
  },
  {
    slug: "qa-testing",
    name: "Quality assurance and testing",
    summary: "Testers and quality engineers who check that software works before it reaches users.",
    exampleRoles: ["QA engineer", "Test automation engineer", "Performance test engineer", "UAT analyst"],
    confirm: C3,
  },
  {
    slug: "project-business-analysis",
    name: "Project management and business analysis",
    summary: "People who run IT projects and turn business needs into requirements the team can build.",
    exampleRoles: ["IT project manager", "Business analyst", "Scrum master", "Systems analyst"],
    confirm: C3,
  },
];

/** At least this many confirmed areas before the skill-areas page, its nav links and the overview section exist. */
export const MIN_CONFIRMED_SKILL_AREAS = 3;
