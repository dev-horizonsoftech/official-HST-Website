import { jobs as contentJobs, jobBoardUi, jobTerms, type JobBoardUi, type JobTerms } from "@/content/jobs";
import type { EngagementType, Job, RemotePolicy } from "@/content/types";
import type { JsonLdObject } from "@/lib/seo";

/**
 * Pure job-board logic (docs/product/prd-jobs.md): URL keys, search params,
 * filtering, facet counts, sorting, pagination, display lines, JSON-LD and the
 * content validator. Every function takes the job list as an argument (the
 * content collection by default), so tests and the preview route pass
 * fixtures and an ATS loader can replace the file later.
 *
 * Dates are ISO calendar dates ("2026-11-24"). "Today" is always passed in:
 * nothing here reads the clock.
 */

export const JOBS_PER_PAGE = 20;
/** A role counts as "New" for this many days after it was posted or reviewed. */
export const NEW_JOB_DAYS = 7;
/** JSON-LD validThrough: this many days after the last review. */
export const VALID_THROUGH_DAYS = 60;
/** Open roles not reviewed for longer than this are flagged by the validator. */
export const STALE_JOB_DAYS = 45;
/** Keyword search input limit. */
export const QUERY_MAX = 100;

export const engagementTypes = ["contract", "contract-to-hire", "direct-hire"] as const satisfies readonly EngagementType[];
export const remotePolicies = ["onsite", "hybrid", "remote"] as const satisfies readonly RemotePolicy[];
export const jobSorts = ["newest", "title"] as const;
export type JobSort = (typeof jobSorts)[number];

/** The `state` filter value for "Remote" (prd-jobs.md: states present plus "Remote"). */
export const REMOTE_STATE = "remote";

const ID_PATTERN = /^j\d{4,}$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const STATE_PATTERN = /^[A-Z]{2}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/* ------------------------------------------------------------------ */
/* Keys and lookup                                                     */
/* ------------------------------------------------------------------ */

/** URL segment of a job: `${id}-${slug}`, e.g. "j1001-sap-mm-analyst-troy-mi". */
export function jobKey(job: Pick<Job, "id" | "slug">): string {
  return `${job.id}-${job.slug}`;
}

/** Detail route of a job. */
export function jobPath(job: Pick<Job, "id" | "slug">): string {
  return `/jobs/${jobKey(job)}`;
}

/** Splits a URL segment into id and slug. The id is the part before the first hyphen. */
export function parseJobKey(key: string): { id: string; slug: string } | undefined {
  const decoded = safeDecode(key).toLowerCase();
  const hyphen = decoded.indexOf("-");
  const id = hyphen === -1 ? decoded : decoded.slice(0, hyphen);
  const slug = hyphen === -1 ? "" : decoded.slice(hyphen + 1);
  if (!ID_PATTERN.test(id)) return undefined;
  return { id, slug };
}

export type JobLookup = {
  job: Job;
  /** The current key. Redirect (308) here when `canonical` is false. */
  key: string;
  /** True when the requested key is exactly the current key. */
  canonical: boolean;
};

/**
 * Finds a job by its URL segment. Lookup is by id; a stale or missing slug
 * still finds the job and reports `canonical: false` so the route can 308.
 * Unknown ids return undefined (404). Closed jobs are found (their pages stay up).
 */
export function findJobByKey(key: string, list: readonly Job[] = contentJobs): JobLookup | undefined {
  const parsed = parseJobKey(key);
  if (!parsed) return undefined;
  const job = list.find((candidate) => candidate.id === parsed.id);
  if (!job) return undefined;
  const current = jobKey(job);
  return { job, key: current, canonical: key === current };
}

export function findJobById(id: string, list: readonly Job[] = contentJobs): Job | undefined {
  return list.find((job) => job.id === id);
}

/** prd-jobs.md alias: the content collection's job for a URL segment. */
export function getJobByKey(key: string): JobLookup | undefined {
  return findJobByKey(key, contentJobs);
}

/* ------------------------------------------------------------------ */
/* Ordering                                                            */
/* ------------------------------------------------------------------ */

/** The date a role was last known to be open. */
export function jobDate(job: Pick<Job, "postedAt" | "reviewedAt">): string {
  return job.reviewedAt ?? job.postedAt;
}

export function sortJobs(list: readonly Job[], sort: JobSort = "newest"): Job[] {
  const sorted = [...list];
  if (sort === "title") {
    sorted.sort((a, b) => a.title.localeCompare(b.title, "en-US") || a.id.localeCompare(b.id));
  } else {
    sorted.sort((a, b) => jobDate(b).localeCompare(jobDate(a)) || b.id.localeCompare(a.id));
  }
  return sorted;
}

/** Open roles only, newest `reviewedAt ?? postedAt` first. */
export function openJobs(list: readonly Job[] = contentJobs): Job[] {
  return sortJobs(
    list.filter((job) => job.status === "open"),
    "newest",
  );
}

/* ------------------------------------------------------------------ */
/* Search params                                                       */
/* ------------------------------------------------------------------ */

export type JobQuery = {
  /** Keyword, trimmed, max QUERY_MAX chars. Empty string when absent. */
  q: string;
  /** Skill area slugs (OR within the group). */
  skill: string[];
  type: EngagementType[];
  work: RemotePolicy[];
  /** USPS code, REMOTE_STATE, or undefined. */
  state?: string;
  sort: JobSort;
  /** 1-based. Clamped to the last page by `paginate`. */
  page: number;
};

export type SearchParamsInput = Record<string, string | string[] | undefined>;

export const emptyJobQuery: JobQuery = { q: "", skill: [], type: [], work: [], sort: "newest", page: 1 };

/**
 * Reads `/jobs?q=&skill=&type=&work=&state=&sort=&page=`. Unknown values are
 * ignored, not errors. Pass `skillSlugs` to drop skill values that match no
 * known area.
 */
export function parseJobQuery(params: SearchParamsInput, skillSlugs?: readonly string[]): JobQuery {
  const q = first(params.q).trim().slice(0, QUERY_MAX);
  const skill = unique(all(params.skill).map((value) => value.toLowerCase())).filter(
    (value) => SLUG_PATTERN.test(value) && (!skillSlugs || skillSlugs.includes(value)),
  );
  const type = unique(all(params.type)).filter(isEngagementType);
  const work = unique(all(params.work)).filter(isRemotePolicy);
  const rawState = first(params.state).trim();
  const state =
    rawState.toLowerCase() === REMOTE_STATE
      ? REMOTE_STATE
      : STATE_PATTERN.test(rawState.toUpperCase())
        ? rawState.toUpperCase()
        : undefined;
  const rawSort = first(params.sort);
  const sort: JobSort = (jobSorts as readonly string[]).includes(rawSort) ? (rawSort as JobSort) : "newest";
  const pageNumber = Number.parseInt(first(params.page), 10);
  const page = Number.isFinite(pageNumber) && pageNumber >= 1 ? pageNumber : 1;
  return { q, skill, type, work, ...(state ? { state } : {}), sort, page };
}

/** True when any filter or keyword narrows the list (sort and page do not). */
export function hasFilters(query: JobQuery): boolean {
  return (
    query.q !== "" || query.skill.length > 0 || query.type.length > 0 || query.work.length > 0 || Boolean(query.state)
  );
}

/** Number of applied filter values (for "Filters (n)"). The keyword is not counted. */
export function filterCount(query: JobQuery): number {
  return query.skill.length + query.type.length + query.work.length + (query.state ? 1 : 0);
}

/**
 * The URL for a query, with a stable parameter order and defaults left out
 * (sort=newest, page=1), so equal searches share one URL.
 */
export function jobSearchHref(query: Partial<JobQuery>, base = "/jobs"): string {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  for (const value of query.skill ?? []) params.append("skill", value);
  for (const value of query.type ?? []) params.append("type", value);
  for (const value of query.work ?? []) params.append("work", value);
  if (query.state) params.set("state", query.state);
  if (query.sort && query.sort !== "newest") params.set("sort", query.sort);
  if (query.page && query.page > 1) params.set("page", String(query.page));
  const search = params.toString();
  return search ? `${base}?${search}` : base;
}

export type FilterGroup = "skill" | "type" | "work" | "state";

/** The query with one applied value removed; pagination resets. */
export function withoutFilter(query: JobQuery, group: FilterGroup, value: string): JobQuery {
  if (group === "state") {
    const { state, ...rest } = query;
    void state;
    return { ...rest, page: 1 };
  }
  if (group === "skill") return { ...query, skill: query.skill.filter((item) => item !== value), page: 1 };
  if (group === "type") return { ...query, type: query.type.filter((item) => item !== value), page: 1 };
  return { ...query, work: query.work.filter((item) => item !== value), page: 1 };
}

/** The query with every filter and the keyword cleared (sort kept). */
export function clearedQuery(query: JobQuery): JobQuery {
  return { ...emptyJobQuery, sort: query.sort };
}

/* ------------------------------------------------------------------ */
/* Filtering and facets                                                */
/* ------------------------------------------------------------------ */

/** Skill area slug to display name, for keyword matching and labels. */
export type SkillNames = Readonly<Record<string, string>>;

/** Lowercase whole-word tokens. "C#", "C++" and ".NET" survive as "c#", "c++", "net". */
function tokens(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}+#]*/gu) ?? [];
}

/** Every keyword token must match a whole word in the title, summary or skill area name. */
export function matchesKeyword(job: Job, q: string, skillNames: SkillNames = {}): boolean {
  const wanted = tokens(q);
  if (wanted.length === 0) return true;
  const haystack = new Set(tokens(`${job.title} ${job.summary} ${skillNames[job.skillArea] ?? ""}`));
  return wanted.every((token) => haystack.has(token));
}

/** True when a job can be worked in, or is based in, the given state (or is remote, for REMOTE_STATE). */
export function matchesState(job: Job, state: string): boolean {
  if (state === REMOTE_STATE) return job.remotePolicy === "remote";
  if (job.location?.state === state) return true;
  if (job.remotePolicy !== "remote") return false;
  const eligibility = job.remoteEligibility ?? "US";
  return eligibility === "US" || eligibility.includes(state);
}

function matchesGroup(job: Job, query: JobQuery, group: FilterGroup | "q", skillNames: SkillNames): boolean {
  switch (group) {
    case "q":
      return matchesKeyword(job, query.q, skillNames);
    case "skill":
      return query.skill.length === 0 || query.skill.includes(job.skillArea);
    case "type":
      return query.type.length === 0 || query.type.includes(job.engagementType);
    case "work":
      return query.work.length === 0 || query.work.includes(job.remotePolicy);
    case "state":
      return !query.state || matchesState(job, query.state);
  }
}

const groups: readonly (FilterGroup | "q")[] = ["q", "skill", "type", "work", "state"];

/**
 * Open jobs matching the query: AND across groups, OR within a group. Closed
 * jobs never match. Sorted by the query's sort.
 */
export function filterJobs(list: readonly Job[], query: JobQuery, skillNames: SkillNames = {}): Job[] {
  const matched = list.filter(
    (job) => job.status === "open" && groups.every((group) => matchesGroup(job, query, group, skillNames)),
  );
  return sortJobs(matched, query.sort);
}

export type FacetOption = {
  value: string;
  /** Jobs this option would show, given every other group's filters. */
  count: number;
  selected: boolean;
};

export type JobFacets = Record<FilterGroup, FacetOption[]>;

/**
 * Option counts per filter group (prd-jobs.md: "counts next to options match
 * results"). An option's count applies every other group's filters and the
 * keyword, so ticking it shows exactly that many more (or, alone in its group,
 * that many) roles. Options with 0 roles are left out unless selected.
 * Skill options follow `skillOrder` when given, else name order; states are
 * alphabetical with Remote last.
 */
export function facetCounts(
  list: readonly Job[],
  query: JobQuery,
  skillNames: SkillNames = {},
  skillOrder?: readonly string[],
): JobFacets {
  const open = list.filter((job) => job.status === "open");

  function others(group: FilterGroup): Job[] {
    return open.filter((job) =>
      groups.every((other) => other === group || matchesGroup(job, query, other, skillNames)),
    );
  }

  function options(group: FilterGroup, values: readonly string[], selected: readonly string[], match: (job: Job, value: string) => boolean) {
    const pool = others(group);
    return values
      .map((value) => ({ value, count: pool.filter((job) => match(job, value)).length, selected: selected.includes(value) }))
      .filter((option) => option.count > 0 || option.selected);
  }

  const skillValues = unique(open.map((job) => job.skillArea).concat(query.skill));
  skillValues.sort((a, b) => {
    if (skillOrder) {
      const ia = skillOrder.indexOf(a);
      const ib = skillOrder.indexOf(b);
      if (ia !== ib) return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib);
    }
    return (skillNames[a] ?? a).localeCompare(skillNames[b] ?? b, "en-US");
  });

  const stateValues = unique(
    open.flatMap((job) => {
      const states = job.location ? [job.location.state] : [];
      if (job.remotePolicy === "remote" && Array.isArray(job.remoteEligibility)) states.push(...job.remoteEligibility);
      return states;
    }),
  ).sort();
  if (open.some((job) => job.remotePolicy === "remote")) stateValues.push(REMOTE_STATE);
  if (query.state && !stateValues.includes(query.state)) stateValues.push(query.state);

  return {
    skill: options("skill", skillValues, query.skill, (job, value) => job.skillArea === value),
    type: options("type", engagementTypes, query.type, (job, value) => job.engagementType === value),
    work: options("work", remotePolicies, query.work, (job, value) => job.remotePolicy === value),
    state: options("state", stateValues, query.state ? [query.state] : [], (job, value) => matchesState(job, value)),
  };
}

/** prd-jobs.md edge case: a filter group renders only when it has at least 2 options. */
export function showFacet(options: readonly FacetOption[]): boolean {
  return options.length >= 2;
}

/* ------------------------------------------------------------------ */
/* Pagination                                                          */
/* ------------------------------------------------------------------ */

export type Page<T> = {
  items: T[];
  /** The page shown (a page beyond the last shows the last). */
  page: number;
  pageCount: number;
  total: number;
  /** 1-based index of the first item shown; 0 when empty. */
  from: number;
  /** 1-based index of the last item shown; 0 when empty. */
  to: number;
};

export function paginate<T>(items: readonly T[], page: number, perPage = JOBS_PER_PAGE): Page<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pageCount);
  const start = (current - 1) * perPage;
  const shownItems = items.slice(start, start + perPage);
  return {
    items: shownItems,
    page: current,
    pageCount,
    total,
    from: total === 0 ? 0 : start + 1,
    to: total === 0 ? 0 : start + shownItems.length,
  };
}

/* ------------------------------------------------------------------ */
/* Display lines                                                       */
/* ------------------------------------------------------------------ */

type Terms = JobTerms;

/** "Troy, MI" / "Remote (U.S.)" / "Remote (MI, OH)" */
export function locationLabel(job: Job, terms: Terms = jobTerms): string {
  if (job.remotePolicy === "remote") {
    const eligibility = job.remoteEligibility ?? "US";
    if (eligibility === "US" || eligibility.length === 0) return terms.remoteAnywhere;
    return terms.remoteStates.replace("{states}", eligibility.join(", "));
  }
  return job.location ? `${job.location.city}, ${job.location.state}` : "";
}

/** "Troy, MI · Hybrid" / "Remote (U.S.)" (prd-jobs.md job card location line). */
export function workLine(job: Job, terms: Terms = jobTerms): string {
  if (job.remotePolicy === "remote") return locationLabel(job, terms);
  return [locationLabel(job, terms), terms.remotePolicy[job.remotePolicy]].filter(Boolean).join(terms.separator);
}

/** "Contract · 6 months" / "Direct hire" */
export function engagementLabel(job: Job, terms: Terms = jobTerms): string {
  const label = terms.engagement[job.engagementType];
  return job.duration && job.engagementType !== "direct-hire" ? `${label}${terms.separator}${job.duration}` : label;
}

const usd = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** "$65–75 / hour", "$120,000–140,000 / year"; undefined without pay. */
export function payLabel(job: Pick<Job, "pay">, terms: Terms = jobTerms): string | undefined {
  if (!job.pay) return undefined;
  const { min, max, unit } = job.pay;
  const range = min === max ? `$${usd.format(min)}` : `$${usd.format(min)}–${usd.format(max)}`;
  return terms.pay[unit].replace("{range}", range);
}

/** Whole days from `from` to `to` (ISO dates); negative when `to` is earlier. */
export function daysBetween(from: string, to: string): number {
  return Math.round((isoDay(to) - isoDay(from)) / 86_400_000);
}

/** ISO date plus n days. */
export function addDays(date: string, days: number): string {
  return new Date(isoDay(date) + days * 86_400_000).toISOString().slice(0, 10);
}

const longDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** "Nov 3, 2026" */
export function formatJobDate(date: string): string {
  return longDate.format(new Date(isoDay(date)));
}

/**
 * "Posted 3 days ago", or "Updated …" when the role was reviewed after it was
 * posted (prd-jobs.md job card). Beyond 30 days the date itself is shown.
 */
export function postedLabel(job: Pick<Job, "postedAt" | "reviewedAt">, today: string, terms: Terms = jobTerms): string {
  const updated = job.reviewedAt !== undefined && job.reviewedAt > job.postedAt;
  const date = updated ? (job.reviewedAt as string) : job.postedAt;
  const set = updated ? terms.updated : terms.posted;
  const days = Math.max(0, daysBetween(date, today));
  if (days === 0) return set.today;
  if (days === 1) return set.yesterday;
  if (days <= 30) return set.days.replace("{n}", String(days));
  return set.date.replace("{date}", formatJobDate(date));
}

/** Posted or reviewed within NEW_JOB_DAYS of today. */
export function isNewJob(job: Pick<Job, "postedAt" | "reviewedAt">, today: string): boolean {
  const days = daysBetween(jobDate(job), today);
  return days >= 0 && days <= NEW_JOB_DAYS;
}

/**
 * Up to `limit` other open roles: same skill area first, then same
 * engagement type, then the rest, newest first within each.
 */
export function similarJobs(job: Job, list: readonly Job[] = contentJobs, limit = 3): Job[] {
  const candidates = openJobs(list).filter((candidate) => candidate.id !== job.id);
  const rank = (candidate: Job) =>
    candidate.skillArea === job.skillArea ? 0 : candidate.engagementType === job.engagementType ? 1 : 2;
  return [...candidates].sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

const employmentType: Record<EngagementType, string> = {
  contract: "CONTRACTOR",
  "contract-to-hire": "CONTRACTOR",
  "direct-hire": "FULL_TIME",
};

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** The description as simple HTML (schema.org JobPosting.description). */
export function jobDescriptionHtml(job: Job, headings: JobBoardUi["detail"]["sections"] = jobBoardUi.detail.sections): string {
  const { overview, responsibilities, requirements, niceToHave } = job.description;
  const list = (heading: string, items: readonly string[]) =>
    items.length === 0
      ? ""
      : `<h3>${escapeHtml(heading)}</h3><ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  return [
    overview.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join(""),
    list(headings.responsibilities, responsibilities),
    list(headings.requirements, requirements),
    list(headings.niceToHave, niceToHave),
  ].join("");
}

/**
 * schema.org JobPosting for an open role (prd-jobs.md "Structured data").
 * Closed roles get none. `baseSalary` appears only with pay. Only fields the
 * site can back.
 */
export function jobPostingJsonLd(
  job: Job,
  organization: { name: string; url: string },
  absoluteUrl: (path: string) => string,
): JsonLdObject | undefined {
  if (job.status !== "open") return undefined;

  const data: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: jobDescriptionHtml(job),
    identifier: { "@type": "PropertyValue", name: organization.name, value: job.id },
    datePosted: job.postedAt,
    validThrough: addDays(jobDate(job), VALID_THROUGH_DAYS),
    employmentType: employmentType[job.engagementType],
    hiringOrganization: { "@type": "Organization", name: organization.name, sameAs: organization.url },
    directApply: true,
    url: absoluteUrl(jobPath(job)),
  };

  if (job.location && job.remotePolicy !== "remote") {
    data.jobLocation = {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location.city,
        addressRegion: job.location.state,
        addressCountry: "US",
      },
    };
  }
  if (job.remotePolicy === "remote") {
    data.jobLocationType = "TELECOMMUTE";
    const eligibility = job.remoteEligibility ?? "US";
    data.applicantLocationRequirements =
      eligibility === "US"
        ? { "@type": "Country", name: "US" }
        : eligibility.map((state) => ({ "@type": "State", name: state }));
  }
  if (job.pay) {
    data.baseSalary = {
      "@type": "MonetaryAmount",
      currency: job.pay.currency,
      value: {
        "@type": "QuantitativeValue",
        minValue: job.pay.min,
        maxValue: job.pay.max,
        unitText: job.pay.unit === "hour" ? "HOUR" : "YEAR",
      },
    };
  }
  return data;
}

/* ------------------------------------------------------------------ */
/* Validator (prd-jobs.md "Validator")                                 */
/* ------------------------------------------------------------------ */

export type JobValidation = { errors: string[]; warnings: string[] };

/**
 * Content rules for the jobs file. `errors` fail CI (tests/unit/jobs.test.ts);
 * `warnings` are advisory (stale open roles, open roles without pay).
 */
export function validateJobs(
  list: readonly Job[],
  context: { skillAreaSlugs: readonly string[]; retiredIds: readonly string[]; today: string },
): JobValidation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();

  const within = (label: string, text: string, min: number, max: number) => {
    if (text.length < min || text.length > max) errors.push(`${label}: length ${text.length}, expected ${min} to ${max}`);
  };
  const items = (label: string, list: readonly string[], min: number, max: number, each: number) => {
    if (list.length < min || list.length > max) errors.push(`${label}: ${list.length} items, expected ${min} to ${max}`);
    list.forEach((item, index) => within(`${label}[${index}]`, item, 1, each));
  };

  for (const job of list) {
    const at = `job ${job.id || "(no id)"}`;
    if (!ID_PATTERN.test(job.id)) errors.push(`${at}: id must be "j" + 4 or more digits`);
    if (seen.has(job.id)) errors.push(`${at}: duplicate id`);
    seen.add(job.id);
    if (context.retiredIds.includes(job.id)) errors.push(`${at}: id was retired and must not be reused`);
    if (!SLUG_PATTERN.test(job.slug) || job.slug.length > 80) errors.push(`${at}: slug must be kebab-case, max 80`);
    within(`${at} title`, job.title, 8, 80);
    within(`${at} summary`, job.summary, 80, 200);
    if (!context.skillAreaSlugs.includes(job.skillArea)) errors.push(`${at}: unknown skill area "${job.skillArea}"`);
    if (job.location === null && job.remotePolicy !== "remote") errors.push(`${at}: location is required unless remote`);
    if (job.location && !STATE_PATTERN.test(job.location.state)) errors.push(`${at}: location.state must be a USPS code`);
    if (Array.isArray(job.remoteEligibility)) {
      for (const state of job.remoteEligibility) {
        if (!STATE_PATTERN.test(state)) errors.push(`${at}: remoteEligibility "${state}" is not a USPS code`);
      }
    }
    if (job.engagementType === "direct-hire") {
      if (job.duration !== null) errors.push(`${at}: duration must be null for direct-hire`);
    } else if (!job.duration) {
      errors.push(`${at}: duration is required for ${job.engagementType}`);
    } else {
      within(`${at} duration`, job.duration, 1, 40);
    }
    if (job.pay) {
      if (!(job.pay.min > 0 && job.pay.max > 0)) errors.push(`${at}: pay must be positive`);
      if (job.pay.min > job.pay.max) errors.push(`${at}: pay.min is greater than pay.max`);
    }
    for (const [label, date] of [
      ["postedAt", job.postedAt],
      ["reviewedAt", job.reviewedAt],
    ] as const) {
      if (date === undefined) continue;
      if (!DATE_PATTERN.test(date) || Number.isNaN(isoDay(date))) errors.push(`${at}: ${label} is not an ISO date`);
      else if (date > context.today) errors.push(`${at}: ${label} is in the future`);
    }
    if (job.reviewedAt !== undefined && job.reviewedAt < job.postedAt) errors.push(`${at}: reviewedAt is before postedAt`);
    if (job.source.trim() === "") errors.push(`${at}: source is empty`);

    const { overview, responsibilities, requirements, niceToHave } = job.description;
    items(`${at} overview`, overview, 1, 3, 600);
    items(`${at} responsibilities`, responsibilities, 3, 10, 200);
    items(`${at} requirements`, requirements, 3, 10, 200);
    items(`${at} niceToHave`, niceToHave, 0, 8, 200);
    if (job.workAuthorization.value !== null) within(`${at} workAuthorization`, job.workAuthorization.value, 1, 300);
    if (job.clientType?.value) within(`${at} clientType`, job.clientType.value, 1, 60);

    if (job.status === "open") {
      const age = daysBetween(jobDate(job), context.today);
      if (age > STALE_JOB_DAYS) warnings.push(`${at}: open and not reviewed for ${age} days`);
      if (!job.pay) warnings.push(`${at}: open without a pay range`);
    }
  }
  return { errors, warnings };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function isEngagementType(value: string): value is EngagementType {
  return (engagementTypes as readonly string[]).includes(value);
}

function isRemotePolicy(value: string): value is RemotePolicy {
  return (remotePolicies as readonly string[]).includes(value);
}

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function all(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return (Array.isArray(value) ? value : [value]).flatMap((item) => item.split(",")).map((item) => item.trim()).filter(Boolean);
}

function unique<T>(values: readonly T[]): T[] {
  return [...new Set(values)];
}

function isoDay(date: string): number {
  return Date.parse(`${date}T00:00:00Z`);
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
