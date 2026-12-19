import type { EngagementType, FaqItem, FactItem, Industry, Job, RemotePolicy, Service, SkillArea, TitledItem } from "./types";

/**
 * SAMPLE DATA. NOT REAL ROLES, AREAS OR CLAIMS.
 *
 * Fixtures for the hidden design preview route (src/app/system/content, noindex,
 * 404 in production, deleted at Gate 3) and for unit tests only. Nothing else
 * may import this file: real jobs live in src/content/jobs.ts and stay empty
 * until the sponsor supplies roles (sitemap assumption A1). Every string here
 * is plainly sample text.
 */

/** Sample skill areas (three, so filters and grids have something to group). */
export const sampleSkillAreas: readonly SkillArea[] = [
  {
    slug: "sample-area-one",
    name: "Sample area one",
    summary: "Sample summary text for a skill area tile.",
    exampleRoles: ["Sample skill A", "Sample skill B", "Sample skill C", "Sample skill D"],
  },
  {
    slug: "sample-area-two",
    name: "Sample area two",
    summary: "Sample summary text for a skill area tile.",
    exampleRoles: ["Sample skill E", "Sample skill F", "Sample skill G", "Sample skill H", "Sample skill I"],
  },
  {
    slug: "sample-area-three",
    name: "Sample area three",
    summary: "Sample summary text for a skill area tile.",
    exampleRoles: ["Sample skill J", "Sample skill K", "Sample skill L", "Sample skill M"],
  },
];

export const sampleSkillNames: Readonly<Record<string, string>> = Object.fromEntries(
  sampleSkillAreas.map((area) => [area.slug, area.name]),
);

const description = {
  overview: [
    "Sample overview paragraph. This text exists only to show how a job description lays out on the preview route. It describes no real team, client or role.",
    "A second sample paragraph, so the spacing between paragraphs can be checked.",
  ],
  responsibilities: [
    "Sample responsibility one, written to show how a list item wraps across lines.",
    "Sample responsibility two.",
    "Sample responsibility three, a little longer so that the line wraps at narrow widths.",
  ],
  requirements: ["Sample requirement one.", "Sample requirement two.", "Sample requirement three."],
  niceToHave: ["Sample nice-to-have one.", "Sample nice-to-have two."],
} satisfies Job["description"];

const areas = ["sample-area-one", "sample-area-two", "sample-area-three"] as const;
const types: readonly EngagementType[] = ["contract", "contract-to-hire", "direct-hire"];
const policies: readonly RemotePolicy[] = ["onsite", "hybrid", "remote"];
const places = [
  { city: "Sample City", state: "MI" },
  { city: "Sample Town", state: "OH" },
  { city: "Sample Falls", state: "TX" },
] as const;
const words = ["data", "platform", "testing", "integration", "reporting"] as const;

/**
 * Fixed "today" for fixtures and tests, so relative dates are stable:
 * the preview route and tests pass this as `today`.
 */
export const sampleToday = "2026-11-24";

function sampleDate(daysAgo: number): string {
  return new Date(Date.parse(`${sampleToday}T00:00:00Z`) - daysAgo * 86_400_000).toISOString().slice(0, 10);
}

/**
 * 25 open sample roles across 3 areas, every engagement type and work
 * arrangement, plus 1 closed role (prd-jobs.md acceptance fixture).
 */
export const sampleJobs: readonly Job[] = [
  ...Array.from({ length: 25 }, (_, index): Job => {
    const n = index + 1;
    const engagementType = types[index % 3];
    const remotePolicy = policies[Math.floor(index / 3) % 3];
    const remote = remotePolicy === "remote";
    const place = places[index % places.length];
    const word = words[index % words.length];
    return {
      id: `j${9000 + n}`,
      slug: `sample-${word}-role-${n}`,
      status: "open",
      title: `Sample ${word} role ${n}`,
      skillArea: areas[index % areas.length],
      location: remote && index % 2 === 0 ? null : { ...place },
      remotePolicy,
      ...(remote ? { remoteEligibility: index % 2 === 0 ? ("US" as const) : ["MI", "OH"] } : {}),
      engagementType,
      duration: engagementType === "direct-hire" ? null : n % 2 === 0 ? "12 months" : "6 months",
      pay:
        n % 5 === 0
          ? null
          : engagementType === "direct-hire"
            ? { min: 100000 + n * 1000, max: 120000 + n * 1000, unit: "year", currency: "USD" }
            : { min: 50 + n, max: 60 + n, unit: "hour", currency: "USD" },
      postedAt: sampleDate(n * 2),
      ...(n === 3 ? { reviewedAt: sampleDate(1) } : {}),
      summary: `Sample summary for preview and tests only. Not a real role. It shows how a ${word} card reads at every width.`,
      description,
      workAuthorization: { value: "Sample work authorization note.", confirm: "fixture: always gated" },
      clientType: { value: "Sample client type", confirm: "fixture: always gated" },
      source: "Fixture only: not a real role",
    };
  }),
  {
    id: "j9100",
    slug: "sample-closed-role",
    status: "closed",
    title: "Sample closed role",
    skillArea: "sample-area-one",
    location: { city: "Sample City", state: "MI" },
    remotePolicy: "onsite",
    engagementType: "contract",
    duration: "6 months",
    pay: { min: 55, max: 65, unit: "hour", currency: "USD" },
    postedAt: sampleDate(40),
    summary: "Sample summary for preview and tests only. Not a real role. It shows how a closed role reads on its page.",
    description,
    workAuthorization: { value: null, confirm: "fixture: always gated" },
    source: "Fixture only: not a real role",
  },
];

/** Sample copy for the preview route's content blocks. */
export const previewContent = {
  meta: {
    title: "Content system preview | Horizon Softech",
    description: "Internal design preview. Not a public page.",
    path: "/system/content",
  },
  h1: "Content system preview",
  lead: "Sample text only. Every block on this page uses fixtures to show layout and states.",
  sectionTitle: "Sample section heading",
  sectionTitleMuted: "with a muted second clause",
  sectionLead: "Sample lead text under a section heading. It runs to two lines at wide widths.",
  facts: [
    { label: "Sample label", value: "Sample value one" },
    { label: "Sample label two", value: "Sample value two" },
    { label: "Sample label three", value: "Sample value three" },
    { label: "Gated label", value: { value: "Never shown", confirm: "fixture: always gated" } },
  ] satisfies FactItem[],
  twoFacts: [
    { label: "Sample label", value: "Sample value one" },
    { label: "Sample label two", value: "Sample value two" },
    { label: "Gated label", value: { value: "Never shown", confirm: "fixture: always gated" } },
  ] satisfies FactItem[],
  steps: [
    { title: "Sample step one", body: "Sample body text for a process step. It explains one stage in two lines." },
    { title: "Sample step two", body: "Sample body text for a process step." },
    { title: "Sample step three", body: "Sample body text for a process step, slightly longer to test wrapping." },
    { title: "Sample step four", body: "Sample body text for a process step." },
    { title: "Gated step", body: "Never shown.", confirm: "fixture: always gated" },
  ] satisfies TitledItem[],
  faq: [
    { question: "Sample question one?", answer: "Sample answer text. It is long enough to wrap onto a second line at most widths." },
    { question: "Sample question two, a little longer than the first one?", answer: "Sample answer text." },
    { question: "Sample question three?", answer: "Sample answer text." },
    { question: "Gated question?", answer: "Never shown.", confirm: "fixture: always gated" },
  ] satisfies FaqItem[],
  inShort: ["Sample point one, short.", "Sample point two, a little longer.", "Sample point three."],
  industries: [
    { slug: "sample-industry-one", name: "Sample industry one", line: "Sample line about an industry.", roles: ["Sample role", "Sample role"] },
    { slug: "sample-industry-two", name: "Sample industry two", line: "Sample line about an industry.", href: "/system/content" },
    { slug: "sample-industry-three", name: "Sample industry three", line: "Sample line about an industry." },
    { slug: "sample-industry-gated", name: "Gated industry", line: "Never shown.", confirm: "fixture: always gated" },
  ] satisfies Industry[],
  services: Array.from({ length: 6 }, (_, index): Service => ({
    slug: `sample-service-${index + 1}`,
    order: index + 1,
    title: `Sample service ${index + 1}`,
    summary: "Sample summary text for a service card, two lines at most widths.",
    focusAreas: ["Sample term", "Sample term", "Sample term"],
    searchIntent: [],
    meta: { title: "Sample", description: "Sample", path: "/system/content" },
    h1: "Sample",
    intro: "Sample",
    capabilities: { heading: "Sample", items: [] },
    engagement: { heading: "Sample", steps: [] },
    outcomes: { heading: "Sample", items: [] },
    faq: { heading: "Sample", items: [] },
    cta: { title: "Sample", action: { label: "Sample", href: "/system/content" } },
  })),
  emptyAction: { label: "Sample action", href: "/system/content" },
  emptySecondary: { label: "Sample secondary", href: "/system/content" },
  resumeLink: { label: "Sample: submit your resume", href: "/system/content#forms" },
  prose: {
    paragraph: "Sample paragraph in soft ink with",
    strong: "one key phrase in full ink",
    rest: "so the hierarchy can be checked at a reading measure of about sixty-eight characters.",
    heading: "Sample prose heading",
    subheading: "Sample subheading",
    list: ["Sample list item one", "Sample list item two", "Sample list item three"],
  },
  reassurance: "Sample reassurance line under a submit button.",
  doors: [
    {
      id: "employers",
      eyebrow: "Sample door one",
      title: "Sample promise for the first door",
      points: ["Sample point one for this door.", "Sample point two for this door.", "Sample point three for this door."],
      primary: { label: "Sample action", href: "/system/content#forms" },
      secondary: { label: "Sample secondary", href: "/system/content" },
    },
    {
      id: "consultants",
      eyebrow: "Sample door two",
      title: "Sample promise for the second door",
      points: ["Sample point one for this door.", "Sample point two for this door.", "Sample point three for this door."],
      primary: { label: "Sample action", href: "/system/content#jobs" },
      secondary: { label: "Sample secondary", href: "/system/content" },
    },
  ],
  doorsLabel: "Sample audience doors",
  skillCount: { one: "1 sample role", many: "{count} sample roles" },
  ask: {
    eyebrow: "Sample ask",
    prompt: "Sample prompt in the rail",
    terms: ["Sample term one", "Sample term two"],
    action: { label: "Sample action", href: "/system/content#forms" },
    reassurance: "Sample reassurance under the aside button.",
  },
  stateOptions: [
    { value: "MI", label: "MI" },
    { value: "OH", label: "OH" },
    { value: "TX", label: "TX" },
  ],
  labels: {
    primitives: "Primitives",
    headings: "Section headings",
    facts: "Fact rows",
    services: "Service cards",
    steps: "Process steps",
    faq: "FAQ",
    rail: "Rail section",
    industries: "Industry grid",
    skills: "Skill area grid",
    doors: "Audience doors",
    empty: "Empty states",
    prose: "Prose",
    jobs: "Job search and list",
    jobsCompact: "Compact job search bar",
    jobStates: "Job list states",
    forms: "Forms",
    detailLink: "Open the job detail preview",
    closedLink: "Open a closed role",
    stripFallback: "Strip with 2 confirmed facts falls back to rows:",
  },
} as const;
