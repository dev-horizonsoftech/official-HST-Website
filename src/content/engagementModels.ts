import type { EngagementModel } from "./types";

/**
 * The three ways to hire (sitemap assumption A3: contract, contract-to-hire,
 * direct hire; nothing else). Copy: docs/copy-v2/hire-talent.md, "Shared
 * content". The first `howItWorks` line is always how the model starts.
 *
 * `typicalTimeline` and `terms` stay gated on content request C9. Who employs
 * the person and who runs payroll wait on C10 and counsel (assumption A5: no
 * visa, W-2 or corp-to-corp language) and live only in the gated comparison
 * rows in hireTalent.ts.
 */
const C6 = "C6: recruiting and screening practice as it is done today";

export const engagementModels: readonly EngagementModel[] = [
  {
    slug: "contract",
    name: "Contract",
    oneLine: "A skilled professional for a defined project or period. The assignment ends, or is extended, by agreement.",
    bestFor: "Project rollouts, backfills, workload peaks, and skills you need for months rather than years.",
    howItWorks: [
      "You send the requisition: skills, location, work arrangement, start date and expected length.",
      "We recruit and screen, then put forward the candidates who match.",
      "You interview and choose. We confirm the start details with you and the candidate in writing.",
      "The assignment runs for the agreed period. If the need changes, you tell us and we adjust.",
    ],
    clientCarries: [
      "Interviewing and choosing from the shortlist",
      "Directing the daily work on the assignment",
      "Access, equipment and onboarding for the role",
      "Telling us early if the length or scope changes",
    ],
    horizonCarries: [
      { value: "Finding and screening candidates", confirm: C6 },
      "Putting forward only people who match the requisition",
      "Confirming start details before day one",
      { value: "Staying in touch with you and the consultant during the assignment", confirm: C6 },
    ],
    typicalTimeline: { value: null, confirm: "C9: typical contract lengths" },
    terms: { value: null, confirm: "C9: extension and notice terms" },
  },
  {
    slug: "contract-to-hire",
    name: "Contract-to-hire",
    oneLine: "A contract assignment with a planned option to hire the person permanently.",
    bestFor:
      "Roles where you want to see the work before a permanent offer, or where permanent headcount is not yet approved.",
    howItWorks: [
      "You send the requisition and tell us you plan to consider a permanent offer.",
      "We recruit and screen candidates who are open to a permanent role, and put forward the ones who match.",
      "You interview and choose. The conversion terms are agreed in writing before the assignment starts.",
      "The person works as a contractor. At the agreed point you decide whether to make a permanent offer.",
      "If you convert, we confirm the details with you and the consultant.",
    ],
    clientCarries: [
      "Telling us up front that you intend to consider conversion",
      "Interviewing, directing the daily work and making the conversion decision",
      "Agreeing the conversion terms before the start",
    ],
    horizonCarries: [
      "Recruiting people who want a permanent role",
      { value: "Writing the conversion terms down before day one", confirm: "C9: conversion window and any fee" },
      "Coordinating the move to permanent when you decide",
    ],
    typicalTimeline: { value: null, confirm: "C9: typical trial period before conversion" },
    terms: { value: null, confirm: "C9: conversion fee, if any, and how it is calculated" },
  },
  {
    slug: "direct-hire",
    name: "Direct hire",
    oneLine: "We find a permanent employee for your team. You hire the person directly.",
    bestFor: "Permanent roles you plan to keep: senior engineers, team leads and hard-to-find skills.",
    howItWorks: [
      "You send the requisition with the salary range, location and what a good first year looks like.",
      "We search, screen and put forward a shortlist of candidates who match.",
      "We help arrange your interviews and gather your feedback after each one.",
      "You make the offer and the person joins your payroll. We stay in touch through the offer and the start.",
    ],
    clientCarries: [
      "A salary range and a clear role description",
      "Interviews, feedback and the offer itself",
      "Employing the person from day one",
    ],
    horizonCarries: [
      { value: "The search and the screening", confirm: C6 },
      "Coordinating interviews and feedback",
      "Supporting the conversation between you and the candidate through the offer",
    ],
    typicalTimeline: { value: null, confirm: "C9: typical search length" },
    terms: { value: null, confirm: "C9: fee structure, guarantee or replacement terms" },
  },
];
