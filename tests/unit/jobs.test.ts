import { describe, expect, it } from "vitest";
import { engagementModels } from "@/content/engagementModels";
import { industries } from "@/content/industries";
import { jobs, retiredJobIds } from "@/content/jobs";
import { sampleJobs, sampleSkillAreas, sampleSkillNames, sampleToday } from "@/content/preview-content";
import { skillAreas } from "@/content/skillAreas";
import type { Job } from "@/content/types";
import {
  addDays,
  clearedQuery,
  daysBetween,
  engagementLabel,
  facetCounts,
  filterCount,
  filterJobs,
  findJobById,
  findJobByKey,
  hasFilters,
  isNewJob,
  jobKey,
  jobPath,
  jobPostingJsonLd,
  jobSearchHref,
  locationLabel,
  matchesKeyword,
  openJobs,
  paginate,
  parseJobKey,
  parseJobQuery,
  payLabel,
  postedLabel,
  showFacet,
  similarJobs,
  sortJobs,
  validateJobs,
  withoutFilter,
  workLine,
} from "@/lib/jobs";

const today = sampleToday;
const skillSlugs = sampleSkillAreas.map((area) => area.slug);
const open = sampleJobs.filter((job) => job.status === "open");
const closed = sampleJobs.find((job) => job.status === "closed") as Job;
const base = open[0];

function job(overrides: Partial<Job>): Job {
  return { ...base, ...overrides };
}

const validationContext = { skillAreaSlugs: skillSlugs, retiredIds: [] as string[], today };

describe("real content collections", () => {
  it("ship empty until the sponsor supplies real entries (assumption A1)", () => {
    expect(jobs).toEqual([]);
    expect(industries).toEqual([]);
  });

  it("hold the three engagement models (A3) and only proposed skill areas, each gated on C3", () => {
    expect(engagementModels.map((model) => model.slug)).toEqual(["contract", "contract-to-hire", "direct-hire"]);
    for (const area of skillAreas) expect(area.confirm, area.slug).toMatch(/^C3/);
  });

  it("pass the validator", () => {
    const result = validateJobs(jobs, {
      skillAreaSlugs: skillAreas.map((area) => area.slug),
      retiredIds: retiredJobIds,
      today: new Date().toISOString().slice(0, 10),
    });
    expect(result.errors).toEqual([]);
  });

  it("never contain a fixture role", () => {
    for (const real of jobs) expect(real.source).not.toMatch(/fixture/i);
  });
});

describe("fixtures", () => {
  it("are valid jobs: 25 open across 3 areas and 1 closed", () => {
    expect(validateJobs(sampleJobs, validationContext).errors).toEqual([]);
    expect(open).toHaveLength(25);
    expect(new Set(open.map((item) => item.skillArea)).size).toBe(3);
  });
});

describe("job keys", () => {
  it("builds the {id}-{slug} key and path", () => {
    expect(jobKey({ id: "j1001", slug: "sap-mm-analyst-troy-mi" })).toBe("j1001-sap-mm-analyst-troy-mi");
    expect(jobPath({ id: "j1001", slug: "sap-mm-analyst-troy-mi" })).toBe("/jobs/j1001-sap-mm-analyst-troy-mi");
  });

  it("parses the id before the first hyphen", () => {
    expect(parseJobKey("j1001-sap-mm-analyst-troy-mi")).toEqual({ id: "j1001", slug: "sap-mm-analyst-troy-mi" });
    expect(parseJobKey("j1001")).toEqual({ id: "j1001", slug: "" });
    expect(parseJobKey("J1001-X")).toEqual({ id: "j1001", slug: "x" });
    expect(parseJobKey("x1001-foo")).toBeUndefined();
    expect(parseJobKey("j12-foo")).toBeUndefined();
    expect(parseJobKey("%E0%A4%A")).toBeUndefined();
  });

  it("finds a job by key, flagging a stale slug for a 308", () => {
    const key = jobKey(base);
    expect(findJobByKey(key, sampleJobs)).toEqual({ job: base, key, canonical: true });
    expect(findJobByKey(`${base.id}-wrong-slug`, sampleJobs)).toEqual({ job: base, key, canonical: false });
    expect(findJobByKey(base.id, sampleJobs)?.canonical).toBe(false);
  });

  it("returns undefined for an unknown id (404) and still finds closed jobs", () => {
    expect(findJobByKey("j9999-x", sampleJobs)).toBeUndefined();
    expect(findJobByKey(jobKey(closed), sampleJobs)?.job.status).toBe("closed");
    expect(findJobById(closed.id, sampleJobs)).toBe(closed);
  });
});

describe("search params", () => {
  it("reads every parameter", () => {
    expect(
      parseJobQuery(
        { q: "  data ", skill: ["sample-area-one", "sample-area-two"], type: "contract", work: "remote", state: "mi", sort: "title", page: "2" },
        skillSlugs,
      ),
    ).toEqual({
      q: "data",
      skill: ["sample-area-one", "sample-area-two"],
      type: ["contract"],
      work: ["remote"],
      state: "MI",
      sort: "title",
      page: 2,
    });
  });

  it("ignores unknown values instead of failing", () => {
    expect(
      parseJobQuery({ type: ["foo", "contract"], work: "moon", skill: "nope", state: "Michigan", sort: "rate", page: "-3" }, skillSlugs),
    ).toEqual({ q: "", skill: [], type: ["contract"], work: [], sort: "newest", page: 1 });
  });

  it("caps the keyword and accepts the Remote state option", () => {
    expect(parseJobQuery({ q: "a".repeat(300) }).q).toHaveLength(100);
    expect(parseJobQuery({ state: "Remote" }).state).toBe("remote");
  });

  it("builds stable URLs without defaults and round-trips", () => {
    const query = parseJobQuery({ skill: "sample-area-one", type: ["contract", "direct-hire"], work: "remote", q: "data" });
    const href = jobSearchHref(query);
    expect(href).toBe("/jobs?q=data&skill=sample-area-one&type=contract&type=direct-hire&work=remote");
    const params = new URLSearchParams(href.split("?")[1]);
    expect(parseJobQuery({ q: params.get("q") ?? undefined, skill: params.getAll("skill"), type: params.getAll("type"), work: params.getAll("work") })).toEqual(query);
    expect(jobSearchHref({ sort: "newest", page: 1 })).toBe("/jobs");
    expect(jobSearchHref({ sort: "title", page: 3 }, "/system/content")).toBe("/system/content?sort=title&page=3");
  });

  it("removes one filter and resets the page; clear keeps the sort", () => {
    const query = parseJobQuery({ type: ["contract", "direct-hire"], state: "MI", sort: "title", page: "3" });
    expect(withoutFilter(query, "type", "contract")).toMatchObject({ type: ["direct-hire"], page: 1 });
    expect(withoutFilter(query, "state", "MI").state).toBeUndefined();
    expect(clearedQuery(query)).toEqual({ q: "", skill: [], type: [], work: [], sort: "title", page: 1 });
    expect(hasFilters(query)).toBe(true);
    expect(filterCount(query)).toBe(3);
    expect(hasFilters(parseJobQuery({ sort: "title", page: "2" }))).toBe(false);
  });
});

describe("filtering", () => {
  const query = (params: Record<string, string | string[]>) => parseJobQuery(params, skillSlugs);

  it("never returns closed jobs", () => {
    expect(filterJobs(sampleJobs, query({})).some((item) => item.status === "closed")).toBe(false);
    expect(openJobs(sampleJobs)).toHaveLength(25);
  });

  it("ORs values within a group and ANDs across groups", () => {
    const contract = filterJobs(sampleJobs, query({ type: "contract" }));
    const both = filterJobs(sampleJobs, query({ type: ["contract", "direct-hire"] }));
    const contractRemote = filterJobs(sampleJobs, query({ type: "contract", work: "remote" }));
    expect(contract.every((item) => item.engagementType === "contract")).toBe(true);
    expect(both.length).toBeGreaterThan(contract.length);
    expect(contractRemote.length).toBeLessThan(contract.length);
    expect(contractRemote.every((item) => item.engagementType === "contract" && item.remotePolicy === "remote")).toBe(true);
  });

  it("matches whole keywords, case-insensitive, in title, summary and skill area name", () => {
    expect(matchesKeyword(job({ title: "Senior SAP MM analyst" }), "sap", {})).toBe(true);
    expect(matchesKeyword(job({ title: "Senior SAP MM analyst" }), "SA", {})).toBe(false);
    expect(matchesKeyword(job({ title: "C# developer", summary: base.summary }), "c#", {})).toBe(true);
    expect(matchesKeyword(job({ title: ".NET developer" }), ".net", {})).toBe(true);
    expect(matchesKeyword(base, "three", sampleSkillNames)).toBe(base.skillArea === "sample-area-three");
    expect(matchesKeyword(base, "area one", sampleSkillNames)).toBe(true);
    expect(filterJobs(sampleJobs, query({ q: "TESTING" }), sampleSkillNames).every((item) => /testing/i.test(item.title + item.summary))).toBe(true);
  });

  it("matches a state by base location or remote eligibility", () => {
    const remoteMiOh = job({ remotePolicy: "remote", location: null, remoteEligibility: ["MI", "OH"] });
    const remoteUs = job({ remotePolicy: "remote", location: null, remoteEligibility: "US" });
    const onsiteTx = job({ remotePolicy: "onsite", location: { city: "Sample", state: "TX" } });
    const list = [remoteMiOh, remoteUs, onsiteTx].map((item, index) => ({ ...item, id: `j800${index}` }));
    expect(filterJobs(list, query({ state: "OH" })).map((item) => item.id).sort()).toEqual(["j8000", "j8001"]);
    expect(filterJobs(list, query({ state: "TX" })).map((item) => item.id).sort()).toEqual(["j8001", "j8002"]);
    expect(filterJobs(list, query({ state: "remote" })).map((item) => item.id).sort()).toEqual(["j8000", "j8001"]);
  });

  it("sorts newest by reviewedAt ?? postedAt, or by title", () => {
    const newest = sortJobs(open, "newest");
    for (let index = 1; index < newest.length; index++) {
      expect((newest[index - 1].reviewedAt ?? newest[index - 1].postedAt) >= (newest[index].reviewedAt ?? newest[index].postedAt)).toBe(true);
    }
    const reviewed = open.find((item) => item.reviewedAt);
    expect(newest[0]).toBe(reviewed);
    const titles = sortJobs(open, "title").map((item) => item.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, "en-US")));
  });
});

describe("facet counts", () => {
  it("counts each option with the other groups applied, so counts match results", () => {
    const query = parseJobQuery({ work: "remote" }, skillSlugs);
    const facets = facetCounts(sampleJobs, query, sampleSkillNames, skillSlugs);
    for (const option of facets.type) {
      const results = filterJobs(sampleJobs, { ...query, type: [option.value as Job["engagementType"]] });
      expect(option.count).toBe(results.length);
    }
    for (const option of facets.work) {
      const results = filterJobs(sampleJobs, { ...query, work: [option.value as Job["remotePolicy"]] });
      expect(option.count).toBe(results.length);
    }
    expect(facets.work.find((option) => option.value === "remote")?.selected).toBe(true);
  });

  it("lists states from open jobs, alphabetical, with Remote last, and skips zero counts", () => {
    const facets = facetCounts(sampleJobs, parseJobQuery({}), sampleSkillNames, skillSlugs);
    expect(facets.state.map((option) => option.value)).toEqual(["MI", "OH", "TX", "remote"]);
    expect(facets.skill.map((option) => option.value)).toEqual(skillSlugs);
    const narrowed = facetCounts(sampleJobs, parseJobQuery({ q: "nothingmatches" }), sampleSkillNames);
    expect(narrowed.type).toEqual([]);
  });

  it("keeps a selected option with zero results so it can be removed", () => {
    const facets = facetCounts(sampleJobs, parseJobQuery({ q: "nothingmatches", type: "contract" }));
    expect(facets.type).toEqual([{ value: "contract", count: 0, selected: true }]);
  });

  it("renders a group only with at least 2 options", () => {
    const single = facetCounts([base], parseJobQuery({}));
    expect(showFacet(single.type)).toBe(false);
    expect(showFacet(facetCounts(sampleJobs, parseJobQuery({})).type)).toBe(true);
  });
});

describe("pagination", () => {
  it("shows 20 then 5, and a page beyond the last shows the last", () => {
    const list = filterJobs(sampleJobs, parseJobQuery({}));
    expect(paginate(list, 1)).toMatchObject({ page: 1, pageCount: 2, total: 25, from: 1, to: 20 });
    expect(paginate(list, 1).items).toHaveLength(20);
    expect(paginate(list, 2).items).toHaveLength(5);
    expect(paginate(list, 9)).toMatchObject({ page: 2, from: 21, to: 25 });
    expect(paginate([], 3)).toMatchObject({ page: 1, pageCount: 1, total: 0, from: 0, to: 0, items: [] });
  });
});

describe("display lines", () => {
  it("formats location and work lines", () => {
    expect(workLine(job({ location: { city: "Troy", state: "MI" }, remotePolicy: "hybrid" }))).toBe("Troy, MI · Hybrid");
    expect(workLine(job({ location: null, remotePolicy: "remote", remoteEligibility: "US" }))).toBe("Remote (U.S.)");
    expect(locationLabel(job({ location: null, remotePolicy: "remote", remoteEligibility: ["MI", "OH"] }))).toBe("Remote (MI, OH)");
    expect(locationLabel(job({ location: null, remotePolicy: "remote", remoteEligibility: undefined }))).toBe("Remote (U.S.)");
  });

  it("formats engagement and pay", () => {
    expect(engagementLabel(job({ engagementType: "contract", duration: "6 months" }))).toBe("Contract · 6 months");
    expect(engagementLabel(job({ engagementType: "direct-hire", duration: null }))).toBe("Direct hire");
    expect(payLabel({ pay: { min: 65, max: 75, unit: "hour", currency: "USD" } })).toBe("$65–75 / hour");
    expect(payLabel({ pay: { min: 120000, max: 140000, unit: "year", currency: "USD" } })).toBe("$120,000–140,000 / year");
    expect(payLabel({ pay: { min: 70, max: 70, unit: "hour", currency: "USD" } })).toBe("$70 / hour");
    expect(payLabel({ pay: null })).toBeUndefined();
  });

  it("labels posted and updated dates relative to today", () => {
    expect(postedLabel({ postedAt: today }, today)).toBe("Posted today");
    expect(postedLabel({ postedAt: addDays(today, -1) }, today)).toBe("Posted yesterday");
    expect(postedLabel({ postedAt: addDays(today, -3) }, today)).toBe("Posted 3 days ago");
    expect(postedLabel({ postedAt: "2026-09-03" }, today)).toBe("Posted Sep 3, 2026");
    expect(postedLabel({ postedAt: addDays(today, -10), reviewedAt: addDays(today, -2) }, today)).toBe("Updated 2 days ago");
    expect(daysBetween("2026-11-01", "2026-11-24")).toBe(23);
  });

  it("marks roles new for 7 days", () => {
    expect(isNewJob({ postedAt: addDays(today, -7) }, today)).toBe(true);
    expect(isNewJob({ postedAt: addDays(today, -8) }, today)).toBe(false);
    expect(isNewJob({ postedAt: addDays(today, -20), reviewedAt: addDays(today, -1) }, today)).toBe(true);
  });

  it("picks similar roles: same skill area first, never itself or closed", () => {
    const similar = similarJobs(base, sampleJobs);
    expect(similar).toHaveLength(3);
    expect(similar.every((item) => item.id !== base.id && item.status === "open")).toBe(true);
    expect(similar.every((item) => item.skillArea === base.skillArea)).toBe(true);
  });
});

describe("JobPosting JSON-LD", () => {
  const organization = { name: "Horizon Softech", url: "https://horizonsoftech.net" };
  const absolute = (path: string) => `https://horizonsoftech.net${path}`;

  it("describes an open onsite role with pay", () => {
    const role = job({ remotePolicy: "onsite", location: { city: "Troy", state: "MI" }, pay: { min: 65, max: 75, unit: "hour", currency: "USD" } });
    const data = jobPostingJsonLd(role, organization, absolute);
    expect(data).toMatchObject({
      "@type": "JobPosting",
      title: role.title,
      datePosted: role.postedAt,
      validThrough: addDays(role.postedAt, 60),
      employmentType: "CONTRACTOR",
      directApply: true,
      url: `https://horizonsoftech.net/jobs/${jobKey(role)}`,
      jobLocation: { "@type": "Place", address: { addressLocality: "Troy", addressRegion: "MI", addressCountry: "US" } },
      baseSalary: { currency: "USD", value: { minValue: 65, maxValue: 75, unitText: "HOUR" } },
    });
    expect(String(data?.description)).toContain("<ul><li>");
  });

  it("uses TELECOMMUTE for remote roles and omits baseSalary without pay", () => {
    const role = job({ remotePolicy: "remote", location: null, remoteEligibility: ["MI", "OH"], pay: null, engagementType: "direct-hire", duration: null });
    const data = jobPostingJsonLd(role, organization, absolute);
    expect(data).toMatchObject({ jobLocationType: "TELECOMMUTE", employmentType: "FULL_TIME" });
    expect(data?.applicantLocationRequirements).toEqual([
      { "@type": "State", name: "MI" },
      { "@type": "State", name: "OH" },
    ]);
    expect(data).not.toHaveProperty("baseSalary");
    expect(data).not.toHaveProperty("jobLocation");
  });

  it("is omitted for closed roles and escapes HTML in descriptions", () => {
    expect(jobPostingJsonLd(closed, organization, absolute)).toBeUndefined();
    const data = jobPostingJsonLd(job({ description: { ...base.description, overview: ["<script>x</script>"] } }), organization, absolute);
    expect(String(data?.description)).toContain("&lt;script&gt;");
  });
});

describe("validator", () => {
  const errorsFor = (list: Job[], context = validationContext) => validateJobs(list, context).errors;

  it("fails duplicate and reused ids", () => {
    expect(errorsFor([base, { ...base, slug: "other-slug" }]).some((error) => error.includes("duplicate id"))).toBe(true);
    expect(errorsFor([base], { ...validationContext, retiredIds: [base.id] }).some((error) => error.includes("retired"))).toBe(true);
  });

  it("fails bad ids, slugs and lengths", () => {
    expect(errorsFor([job({ id: "1001" })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ slug: "Not_Kebab" })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ slug: "a".repeat(81) })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ title: "Short" })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ summary: "Too short." })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ description: { ...base.description, requirements: ["One", "Two"] } })]).length).toBeGreaterThan(0);
  });

  it("fails an unknown skill area", () => {
    expect(errorsFor([job({ skillArea: "unknown-area" })])).toEqual([`job ${base.id}: unknown skill area "unknown-area"`]);
  });

  it("enforces duration rules by engagement type", () => {
    expect(errorsFor([job({ engagementType: "contract", duration: null })]).length).toBe(1);
    expect(errorsFor([job({ engagementType: "contract-to-hire", duration: null })]).length).toBe(1);
    expect(errorsFor([job({ engagementType: "direct-hire", duration: "6 months" })]).length).toBe(1);
  });

  it("fails bad pay, future dates, empty source and missing location", () => {
    expect(errorsFor([job({ pay: { min: 80, max: 70, unit: "hour", currency: "USD" } })]).length).toBe(1);
    expect(errorsFor([job({ pay: { min: 0, max: 70, unit: "hour", currency: "USD" } })]).length).toBe(1);
    expect(errorsFor([job({ postedAt: addDays(today, 1) })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ reviewedAt: addDays(today, 2) })]).length).toBeGreaterThan(0);
    expect(errorsFor([job({ source: "  " })])).toEqual([`job ${base.id}: source is empty`]);
    expect(errorsFor([job({ remotePolicy: "onsite", location: null })]).length).toBe(1);
  });

  it("warns, without failing, on stale open roles and open roles without pay", () => {
    const stale = validateJobs([job({ postedAt: addDays(today, -60), reviewedAt: undefined, pay: null })], validationContext);
    expect(stale.errors).toEqual([]);
    expect(stale.warnings).toHaveLength(2);
  });
});
