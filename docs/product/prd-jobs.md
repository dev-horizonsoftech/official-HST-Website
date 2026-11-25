# PRD: Find Jobs (HS-029)

Routes: `/jobs`, `/jobs/[jobKey]`, `/jobs/[jobKey]/apply`, `/jobs/submit-resume`, `/jobs/faq`. The fraud page `/fraud-alert` is in `prd-compliance.md`.
Depends on: A1 (typed file, empty until real roles), A5 (no visa / W-2 / C2C language), A6 (EEO yes, E-Verify no), R9.

## Audience and job to be done

| Who | Job to be done |
|---|---|
| U.S. IT professional looking for a contract, contract-to-hire or direct-hire role | "Is there a role that fits my skills, where and how I want to work, at a rate I can see? Can I apply in two minutes without an account?" |
| Same person, no fitting role today | "Can I leave my resume with someone who will actually read it?" |
| Skeptical candidate | "Is this a real firm and a real job, or a scam?" |

## The one action

**Apply** (job detail → apply). When no role fits or none are open: **Submit your resume**.

## Problem with the current site

`/careers` (built under HS-016) is written for a consulting firm's own engineers: a single page, no per-role URLs, no filters, no engagement type, no pay, no fraud guidance. The old WordPress job page posted years-old immigration-style notices with postal-mail applications. Neither works for a vendor whose core business is placing consultants into U.S. client roles.

## Content model

### `src/content/jobs.ts` (data; replaces `jobs` in `careers.ts`)

```ts
export type EngagementType = "contract" | "contract-to-hire" | "direct-hire";
export type RemotePolicy = "onsite" | "hybrid" | "remote";

export type Job = {
  /** Stable, never reused. Format: "j" + 4+ digits, e.g. "j1001". */
  id: string;
  /** Kebab-case title + location, max 80 chars, e.g. "sap-mm-analyst-troy-mi". */
  slug: string;
  status: "open" | "closed";
  /** 8 to 80 chars. A real job title, no internal codes, no emoji, no "URGENT". */
  title: string;
  /** Must match a slug in src/content/skillAreas.ts. */
  skillArea: string;
  /** null only when remotePolicy is "remote" with no base location. */
  location: { city: string; state: string /* USPS 2-letter */ } | null;
  remotePolicy: RemotePolicy;
  /** For "remote": the states the role may be worked from, or "US" for anywhere in the U.S. */
  remoteEligibility?: readonly string[] | "US";
  engagementType: EngagementType;
  /** Required for contract and contract-to-hire ("6 months", "12 months, likely extension"). Max 40 chars. Must be null for direct-hire. */
  duration: string | null;
  /** Optional in the type; see "Pay range rule" below. */
  pay: { min: number; max: number; unit: "hour" | "year"; currency: "USD" } | null;
  /** ISO date. Not in the future. */
  postedAt: string;
  /** ISO date of the last check that the role is still open. Defaults to postedAt. */
  reviewedAt?: string;
  /** 80 to 200 chars. Card excerpt and meta description. */
  summary: string;
  description: {
    /** 1 to 3 paragraphs, each max 600 chars. Who the team is, what the work is. Client described by type only, e.g. "a regional bank". */
    overview: readonly string[];
    /** 3 to 10 items, each max 200 chars. */
    responsibilities: readonly string[];
    /** 3 to 10 items, each max 200 chars. Must-haves only. */
    requirements: readonly string[];
    /** 0 to 8 items, each max 200 chars. */
    niceToHave: readonly string[];
  };
  /** Gated per A5. Renders only when `confirm` is removed. Max 300 chars. */
  workAuthorization: Fact<string | null>;
  /** Gated. "A regional insurer". Renders only when confirmed by the sponsor. Max 60 chars. */
  clientType?: Fact<string | null>;
  /** Not rendered. Who supplied the role and when, e.g. "Varun, 2026-12-10, req #123". Required: the guardrail against invented jobs. */
  source: string;
};

export const jobs: readonly Job[] = []; // empty until the sponsor supplies real roles (A1)
```

EEO text is **not** a job field. Every job renders the shared `compliance.eeo.jobFooter` from `src/content/compliance.ts`, so wording changes once.

Helpers in `src/lib/jobs.ts`: `openJobs()` (status open, newest `reviewedAt ?? postedAt` first), `getJobByKey(key)`, `jobKey(job)` → `${id}-${slug}`, `filterJobs(jobs, params)`, `facetCounts(jobs)`.

### `src/content/skillAreas.ts`
`{ slug, name (max 40), summary (max 160), exampleRoles: string[] (3 to 8, each max 50), confirm? }[]`. Shared with Hire Talent. Draft list and gating in `prd-hire-talent.md`. A job may reference an unconfirmed area; the filter then shows the area's name only if at least one open job uses it (the job itself is the evidence).

### `src/content/jobSeekers.ts` (copy)
Page copy for the five routes: meta, h1, leads, empty states, form labels and errors, FAQ items, fraud notice text. Migrates the reusable form copy from `careers.ts.apply`.

### Validator (`src/lib/jobs.test.ts`, runs in CI)
Fails the build when: ids are not unique; an id was ever reused (keep `retiredJobIds` in `jobs.ts`); slug not kebab-case or over 80 chars; any length bound above is broken; `skillArea` is not in `skillAreas.ts`; `duration` is missing for contract or contract-to-hire, or present for direct-hire; `pay.min > pay.max` or a non-positive value; `postedAt` or `reviewedAt` in the future; `source` empty; `location` null while `remotePolicy` is not `remote`.
Warns (non-failing, printed by `npm run content:check`): open job with `reviewedAt ?? postedAt` older than 45 days; open job without `pay`.

### Pay range rule (decision for the sponsor; see Risks)
Several U.S. states and cities require a good-faith pay range in postings for roles that can be worked there, including remote roles open to their residents. **Default: every open job carries `pay`.** A job without `pay` may be published only if it is onsite or hybrid in a state the sponsor's counsel has cleared, and the validator warns on it. Counsel confirms the rule (content request C5).

## URL scheme

| Route | Pattern | Example |
|---|---|---|
| Search | `/jobs?q=&skill=&type=&work=&state=&sort=&page=` | `/jobs?skill=data-analytics&type=contract&work=remote` |
| Detail | `/jobs/{id}-{slug}` | `/jobs/j1001-sap-mm-analyst-troy-mi` |
| Apply | `/jobs/{id}-{slug}/apply` | `/jobs/j1001-sap-mm-analyst-troy-mi/apply` |

- Lookup is by `id` (the part before the first hyphen). If the slug part differs from the current slug, 308 to the canonical key. Unknown id: 404.
- Query param values are slugs: `type` ∈ `contract | contract-to-hire | direct-hire`; `work` ∈ `onsite | hybrid | remote`; `state` is a USPS code; `sort` ∈ `newest | title`; `page` ≥ 1. Unknown values are ignored, not errors.
- `/jobs` with any filter param is `noindex, follow` and canonical to `/jobs`.

---

## Page 1: `/jobs` (search and list)

Server Component reading `searchParams`; the filter form is a plain GET form, so it works without JavaScript. A small client enhancement may auto-submit on change.

| # | Section | Job | Content slots | Gated / empty behaviour |
|---|---|---|---|---|
| 1 | Page header | Say what this is and how many roles are open | eyebrow "Find jobs"; h1 (max 60); lead (max 200); live count "N open roles" | Count hidden at 0 |
| 2 | Fraud notice (inline, compact) | Pre-empt scams | 1 sentence (max 160) + link to `/fraud-alert`; legitimate email domain (from `company.recruitingDomains`) | Domain sentence hidden until confirmed; the link always shows |
| 3 | Search and filters | Narrow the list | keyword `q` (title, summary, skill area name; case-insensitive, max 100 chars); Skill area (select, options from open jobs, with counts); Engagement type (checkbox group, 3, with counts); Work arrangement (checkbox group, 3, with counts); State (select, states present in open jobs plus "Remote"); Sort (Newest first default, Title A–Z); Clear all link | Whole section hidden when 0 open jobs. Options with 0 count are not shown |
| 4 | Results | Scan roles | Result count sentence ("Showing 1–20 of 34"); job cards; pagination (20 per page, numbered, prev/next) | See states |
| 5 | Resume prompt | Catch people with no match | heading (max 50), one sentence (max 140), button "Submit your resume" → `/jobs/submit-resume` | Always shown |
| 6 | FAQ teaser | Answer the top worry | 3 FAQ questions linking to `/jobs/faq` | Always shown |

**Job card fields, in order:** title (link to detail, the card's only link besides Apply); location line ("Troy, MI · Hybrid" / "Remote (U.S.)" / "Remote (MI, OH)"); engagement type badge plus duration for contract types ("Contract · 6 months"); pay range ("$65–75 / hour", "$120,000–140,000 / year"); skill area name; posted label ("Posted 3 days ago", or "Updated …" when `reviewedAt` is later than `postedAt`); summary (max 200). No save, no share at L1.

**Search behaviour:** filters combine with AND across groups and OR within a group. Keyword matches whole words, case-insensitive, against title, summary and skill area name. Pagination resets to page 1 when any filter changes. A page number beyond the last page shows the last page.

### States

| State | Trigger | What renders |
|---|---|---|
| No jobs at all (launch default) | `openJobs().length === 0` | Header without count; fraud notice; **empty state**: title "No roles are posted right now" (max 50), body (max 200) explaining roles open as clients ask and that resumes are read, primary button "Submit your resume", secondary link "Read the job seeker FAQ". Filters and pagination not rendered. Page stays indexable |
| No match | jobs exist, filters return 0 | "No roles match these filters." + "Clear all filters" link + resume prompt. Filters stay visible with the user's choices |
| Results | ≥ 1 match | Cards |
| Loading | Server render; navigation between filter states | Route `loading.tsx` with a skeleton list of 4 cards (no spinner-only state); reduced motion respected |
| Error | Loader throws (only possible once a feed replaces the file) | Route `error.tsx`: "We could not load roles. Try again." + retry button + "Submit your resume" link |

## Page 2: `/jobs/[jobKey]` (detail)

| # | Section | Job | Content slots | Gated / empty behaviour |
|---|---|---|---|---|
| 1 | Breadcrumb | Orientation | Find jobs › {skill area name} › {title} | |
| 2 | Job header | Decide in five seconds | h1 = title; fact strip: Location / Work arrangement / Engagement type / Duration / Pay / Posted; Job ID ("j1001", copyable text); primary button "Apply" → `/jobs/{key}/apply` | Duration row hidden for direct-hire. Pay row hidden when `pay` is null. Client type line ("Client: a regional bank") only when confirmed |
| 3 | About the role | Context | `description.overview` paragraphs | Required |
| 4 | What you will do | | `responsibilities` list | Required |
| 5 | What you need | | `requirements` list | Required |
| 6 | Nice to have | | `niceToHave` list | Hidden when empty |
| 7 | Work authorisation | | `workAuthorization` | Hidden until confirmed (A5) |
| 8 | Pay note | Explain the range | Shared sentence from `compliance.payNote` (good-faith range, final pay depends on skills and experience) | Shown only when `pay` is present; text gated on counsel (C5) — if unconfirmed, the range shows without the note |
| 9 | Benefits | | Shared consultant benefits from `compliance.consultantBenefits` | Hidden until confirmed (C13) |
| 10 | Apply band | Repeat the action | "Apply" button + "Not quite right? Submit your resume" link | |
| 11 | Legal tail | Compliance | EEO job footer (`compliance.eeo.jobFooter`), accommodation sentence with contact (gated on C5), fraud notice sentence + link | EEO always; accommodation contact hidden until confirmed, sentence then links to `/eeo` instead |
| 12 | Similar roles | Keep the visitor | Up to 3 open jobs, same skill area first, then same engagement type, newest first | Hidden when none |

**Closed role** (`status: "closed"`): page still renders so links from job boards do not 404; a notice "This role is closed" replaces the Apply buttons; similar roles move directly under the header; `noindex`; excluded from sitemap and JSON-LD. A job removed from the file returns 404.

**Structured data:** `JobPosting` JSON-LD for open jobs only: title, description (HTML from sections), datePosted, validThrough (postedAt/reviewedAt + 60 days), employmentType (contract → `CONTRACTOR`, contract-to-hire → `CONTRACTOR`, direct-hire → `FULL_TIME`), hiringOrganization (name only; logo once a brand asset exists), jobLocation or `jobLocationType: TELECOMMUTE` with `applicantLocationRequirements`, baseSalary when `pay` exists, identifier = id. No fields we cannot back (no `directApply` claim beyond what the form does: set `directApply: true`).

**Metadata:** title "{title} – {city, ST | Remote} | Horizon Softech" (max 60, truncate title first); description = summary.

## Page 3: `/jobs/[jobKey]/apply`

One screen, no account, `noindex`. Header shows the role title, location and engagement type with a "Back to the role" link. Closed or unknown job: closed → message + link to `/jobs`; unknown → 404.

**Form fields** (server action `src/app/actions/apply.ts`, Zod schema extends `src/lib/forms/schemas.ts`; limits from `src/lib/forms/limits.ts`):

| Field | Type | Required | Validation |
|---|---|---|---|
| Job id | hidden | yes | Must be an open job id; otherwise error state "This role has closed" |
| First name | text | yes | 1–50, single line |
| Last name | text | yes | 1–50, single line |
| Email | email | yes | existing `email` rule (max 254) |
| Phone | tel | yes | 7–40 chars, digits, spaces, `+ ( ) - .` only |
| City and state | text | yes | 2–100, single line |
| Resume | file | yes | PDF, DOC, DOCX; ≤ 5 MB (existing `resume` rule) |
| LinkedIn or portfolio link | url | no | existing `link` rule (https) |
| Anything we should know | textarea | no | max 2,000 |
| Work authorisation | radio | — | **Not rendered at L1** (A5). Defined in the schema behind a gate so it ships with one content change |
| Honeypot + elapsed time | hidden | — | existing spam rules |

Under the button: consent sentence linking to `/privacy#applicants` ("We use what you send to consider you for this and similar roles. See how we handle applicant data."). No SMS consent, no marketing opt-in at L1.

**States:** idle; submitting (button "Sending…", disabled, form `aria-busy`); invalid (error summary at top with links to fields, per-field messages, values kept except the file); success (panel: "Application sent" heading, one sentence on what happens next with the reply promise gated on C2, links to similar roles and to `/jobs`; focus moves to the panel heading); delivery error (message + retry, mailto fallback once the careers email is confirmed); not configured (existing `not_configured` copy pattern: says plainly the form is not switched on and gives the email, once confirmed). Spam result looks like a generic error (existing behaviour).

## Page 4: `/jobs/submit-resume`

Reuses `ApplicationForm` and the HS-016 action, re-pointed. Sections: header (h1 max 60, lead max 200 saying a recruiter reads it and contacts you when a role fits; "reads every resume" gated on C2); form; three-line "what happens next" (submit → a recruiter reviews against open and upcoming roles → contact only if there is a fit; no step promises a timeframe unless C2 is confirmed); fraud notice sentence.

Fields: as Apply, minus job id, plus **Skill area** (select from confirmed `skillAreas`, plus "Other"; required) and **Preferred engagement** (checkbox group, 3, optional) and **Preferred work arrangement** (checkbox group, 3, optional). Resume required (a link alone is not enough here: recruiters need a document). States as Apply.

## Page 5: `/jobs/faq`

8 to 12 questions in 4 groups, each answer max 120 words, from `jobSeekers.faq`. Uses `FaqList`. FAQPage JSON-LD for confirmed items only.

| Group | Questions (draft, hs-cmo writes final) | Gated? |
|---|---|---|
| Working with us | Do I pay anything to apply or be placed? (No.) · What happens after I apply? · Will you send my resume to a client without asking me? | Third answer gated on C6 (the actual practice) |
| Contract roles | What is the difference between contract, contract-to-hire and direct hire? · How long do contracts last? · Who is my employer on a contract? | Employer answer gated on A5 / C10 |
| Pay and benefits | How is pay set? · Are benefits offered on contract roles? | Benefits answer gated on C13 |
| Safety and privacy | How do I know a message is really from Horizon? (→ `/fraud-alert`) · How do you use my data and how do I ask you to delete it? (→ `/privacy#applicants`) | Domain sentence gated on C7 |

A gated question is hidden entirely; the page must still have at least 6 visible questions to ship (5 are ungated above).

## Acceptance criteria (QA checklist)

Search and list
- [ ] With `jobs = []`, `/jobs` renders the empty state, no filter form, no count, primary button to `/jobs/submit-resume`; axe clean; 375px no horizontal scroll.
- [ ] With a fixture of 25 open jobs across ≥ 3 skill areas (fixture lives only in tests, never in `src/content`), page 1 shows 20, page 2 shows 5, `?page=9` shows page 2.
- [ ] Each filter group narrows results; two values in one group widen (OR); two groups narrow (AND); counts next to options match results.
- [ ] Unknown param values (`?type=foo`) are ignored without error.
- [ ] Filter form submits and works with JavaScript disabled.
- [ ] Filtered URLs carry `noindex` and canonical `/jobs`.
- [ ] Closed jobs never appear in results, counts or the sitemap.
- [ ] Sort "Newest" orders by `reviewedAt ?? postedAt` desc; "Title" A–Z.

Detail
- [ ] `/jobs/j1001-wrong-slug` 308s to the canonical key; `/jobs/j9999-x` returns 404.
- [ ] Direct-hire job shows no duration row; job with `pay: null` shows no pay row and no pay note.
- [ ] `workAuthorization`, `clientType`, benefits and accommodation contact do not render while their `confirm` note exists.
- [ ] EEO job footer renders on every job.
- [ ] Closed job shows "This role is closed", no Apply button, `noindex`, no JSON-LD.
- [ ] JSON-LD validates as `JobPosting` (schema.org) for an open fixture job; `baseSalary` present only with `pay`.
- [ ] One h1 per page; headings in order; Apply buttons reachable by keyboard.

Apply and submit resume
- [ ] Each required field empty → error summary lists it, focus moves to the summary, links jump to fields.
- [ ] 6 MB PDF and a .png are rejected with the file messages; 4 MB DOCX accepted.
- [ ] Posting with a closed or unknown job id returns the "role has closed" error, not success.
- [ ] Honeypot filled or submit under 3 s → generic error, nothing delivered.
- [ ] Success panel receives focus; success is shown only when delivery succeeded (existing contract in `deliverSubmission`).
- [ ] No work-authorisation question renders anywhere at L1.
- [ ] Apply pages are `noindex` and disallowed in `robots.txt`.

Content guardrails
- [ ] `src/content/jobs.ts` ships with `jobs = []` until the sponsor supplies roles; a CI test fails if any job has an empty `source`.
- [ ] Validator fails on each rule listed under "Validator"; warns on stale (> 45 days) and on missing pay.

FAQ
- [ ] At least 6 visible questions; gated ones absent from both HTML and JSON-LD.

## Edge cases

- One open job: filters hidden (fewer than 2 values in every group is pointless); list shows the single card. Rule: a filter group renders only when it has ≥ 2 options.
- Remote job with `remoteEligibility: ["MI","OH"]`: location line "Remote (MI, OH)"; state filter matches MI and OH.
- Very long titles (80 chars) wrap; no truncation in the h1.
- A job's skill area later removed from `skillAreas.ts`: validator fails, not runtime.
- Sponsor sends a role without pay for a remote U.S. role: validator warns; PM rule says do not publish until pay is supplied or counsel clears it.
- Candidate applies twice to the same role: accepted both times at L1 (no dedupe without storage); recruiter dedupes.

## Out of scope (launch)

Job alerts and saved jobs (L2); candidate accounts; apply with LinkedIn; resume parsing; named recruiter per job (L2, needs C15); ATS integration; salary guide; skill landing pages (L3); SMS; chat; visa or sponsorship content (A5); E-Verify line (A6).

## Risks

1. **Empty board at launch reads as "no business".** Mitigation: Hire Talent leads the nav, home shows no search until 3 jobs, the empty state is written as a resume path. Real fix: C1.
2. **Pay transparency.** Posting a remote U.S. role without a range can breach state law. Mitigation: pay is the default; counsel confirms (C5). **Sponsor must see this.**
3. **Stale roles.** A role left open after it is filled damages trust and wastes candidates' time. Mitigation: `reviewedAt`, 45-day warning, closed state. Needs an owner who updates the file weekly (C1).

## Open questions

- Who owns adding, reviewing and closing roles, and how often (C1)?
- Should resumes be stored anywhere other than the delivery email (privacy and retention, C5)?
- Is an ATS planned? If yes, which one, and when (changes the loader only)?
