# Horizon Softech website backlog

Tickets are `HS-###`. Status flow: Backlog → Todo → In Progress → In Review → Done. Owner is an agent or a person. Sponsor: Varun.

Sprint 0 (setup and discovery) runs 2026-11-23 to 2026-12-04 and ends at Gate 1. No application code is written in Sprint 0. Question numbers refer to the kickoff doc.

| ID | Title | Priority | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-001 | Workspace, six `hs-*` agents, CLAUDE.md, backlog, kickoff doc | Urgent | 2 | infra | Done | Claude (PM) | — |
| HS-002 | Answer the 35 discovery questions (due 2026-12-01) | Urgent | — | content | Todo | sponsor | HS-001 |
| HS-003 | Decide: reuse the August code and repository, keep the repository only, or start clean (question 1) | Urgent | — | infra | Todo | sponsor | HS-001 |
| HS-004 | Free at least 3 GB on the build machine (331 MB free on 2026-11-23) | Urgent | — | infra | Todo | sponsor | — |
| HS-005 | Content source: capture every page of the old site and the copy in the August repository into `docs/content-source.md` | High | 2 | content | Todo | Claude (PM) | HS-001 |
| HS-006 | Positioning statement and message hierarchy | High | 3 | content | Superseded by HS-030 (2026-11-24 repositioning) | hs-cmo | HS-002 |
| HS-007 | Page requirements (PRDs) for the launch pages | High | 5 | content | Superseded by HS-029 | hs-pm | HS-002, HS-006 |
| HS-008 | Scaffold Next.js app, tooling, scripts, CI config | Urgent | 3 | infra | Backlog | hs-sde | HS-003, HS-004, Gate 1 |
| HS-009 | Design direction: measured spec from the sponsor's reference, or three directions to choose from (question 14) | Urgent | 5 | design | Backlog | hs-cdo | HS-002 |
| HS-010 | Design tokens, fonts, globals.css, shadcn primitives | Urgent | 5 | infra, component | Backlog | hs-sde | HS-008, HS-009, Gate 2 |
| HS-011 | Content model: company, nav, services, jobs, team, clients | Urgent | 5 | content, infra | Backlog | hs-sde | HS-007, HS-008 |
| HS-012 | Layout chrome: SiteHeader, SiteFooter, Container, Section; metadata helper; motion helpers | Urgent | 8 | infra, component | Backlog | hs-sde | HS-010, HS-011 |
| HS-013 | Home page | High | 8 | page | Superseded by HS-034 | hs-sde | HS-012 |
| HS-014 | Services index and six detail pages | High | 8 | page | Superseded by HS-040, HS-043 (routes retired by HS-033) | hs-sde | HS-012 |
| HS-015 | About page | High | 3 | page | Superseded by HS-044 | hs-sde | HS-012 |
| HS-016 | Careers page with listings and an application form | High | 5 | page, infra | Superseded by HS-035 to HS-038 (form code reused) | hs-sde | HS-012 |
| HS-017 | Contact page with server action, Zod validation, spam protection, email delivery (question 30) | High | 5 | page, infra | Extended by HS-044 (topic routing); delivery still open (C2) | hs-sde | HS-012 |
| HS-018 | Privacy, Terms, cookie consent | Medium | 3 | page, legal | Superseded by HS-045 (cookie consent not needed at launch) | hs-sde | HS-012 |
| HS-019 | SEO: sitemap, robots, OG image, JSON-LD Organization, redirects from the old `?page_id=` URLs | High | 3 | seo | Redirect map superseded by HS-033 | hs-sde | HS-013 |
| HS-020 | Tests: Vitest for content validators, metadata, form actions; Playwright smoke with axe | High | 5 | infra, a11y | Backlog | hs-qa | HS-017 |
| HS-021 | Lighthouse CI budget and performance pass | High | 3 | perf | Backlog | hs-qa | HS-019 |
| HS-022 | Design review of all built pages | High | 3 | design | Backlog | hs-cdo | HS-018 |
| HS-023 | GitHub remote, Vercel project, preview deployments (questions 31, 32) | High | 2 | infra | Backlog | sponsor + Claude | HS-003 |
| HS-024 | Domain, DNS and mail map for horizonsoftech.net; cutover runbook (questions 28, 29) | High | 3 | infra | Backlog | sponsor + Claude | HS-002 |

## Ticket details

### HS-001 — Workspace and team
Done 2026-11-23. `~/Downloads/Horizon-Softech` holds `.claude/agents/hs-*.md`, `.claude/agent-memory/`, `CLAUDE.md`, this backlog, and an initialised Git repository on `main` with no commits and no remote. The kickoff doc is linked from `CLAUDE.md`.

### HS-003 — The August work
The August 2026 attempt is at `~/Horizon Softech/website` (GitHub `dev-horizonsoftech/website`, private, 8 commits, last push 2026-08-04, 16 of 18 issues open). It has a home page and inner pages in a dark and violet design, placeholder imagery from Wikimedia Commons, a partial content model (`src/lib/services.ts`, `src/lib/insights.ts`), no tests, and a contact route that logs to the console. PM recommendation: start clean here and mine it for copy.

### HS-004 — Disk
`df -h ~` showed 331 MB free on 2026-11-23. `npm install` plus a build needs about 1.5 GB; parallel agent worktrees need the same again each.

### HS-008 — Scaffold
Not started by design. It needs HS-003 (where the code lives), HS-004 (disk) and Gate 1 (stack accepted).

## Design v2 (sponsor direction, 2026-11-24)

The sponsor reviewed five reference templates and asked for a blend, built as original work: one reference's motion, page flow, scroll effects and hero; a second reference's hero as the alternative; a third's typographic polish in content; a fourth's content and component structure. The brief is to understand component flow, not to replicate. No code, assets, copy or exact token values are taken from any reference.

| ID | Title | Priority | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-025 | Reference study: DOM structure, motion and scroll behaviour of the four references, documented in `docs/design/research/` | Urgent | 3 | design | In Progress | Claude (PM) | — |
| HS-026 | Design system v2: motion and scroll spec, hero, page flow, component structure, token changes | Urgent | 5 | design | Backlog | hs-cdo | HS-025 |
| HS-027 | Implement design v2 across the built pages | Urgent | 8 | component, page | Rescoped: applies to v2 IA pages via HS-031; do not restyle pages being retired | hs-sde | HS-026, HS-031 |
| HS-028 | QA gate on design v2: accessibility, reduced motion, performance, 375px | Urgent | 3 | a11y, perf | Backlog | hs-qa | HS-027 |

## Prime-vendor v2 (sponsor repositioning, 2026-11-24)

The sponsor repositioned the site as a U.S. IT staffing vendor ("prime-vendor identity rather than a consultancy feel"). Product definition: `docs/product/sitemap.md`, `docs/product/prd-*.md`, `docs/product/content-requests.md`. Accepted assumptions A1 to A6 are listed in `sitemap.md`. C-numbers are content requests. Blast-radius files (CLAUDE.md rule 7) are named per ticket.

| ID | Title | Priority | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-029 | Product definition v2: sitemap, six PRDs, content requests | Urgent | 5 | content | In Review (sponsor) | hs-pm | — |
| HS-030 | Messaging v2: prime-vendor positioning, message hierarchy, copy for all L1 pages to the PRD slot lengths (supersedes `docs/positioning.md`) | Urgent | 5 | content | Backlog | hs-cmo | HS-029 |
| HS-031 | Design v2 for the new IA: two-door home, jobs list/detail/apply, Hire Talent templates, nav dropdowns, footer | Urgent | 5 | design | Backlog | hs-cdo | HS-029, HS-026 |
| HS-032 | Content model v2: `jobs.ts` + validator + `src/lib/jobs.ts`, `skillAreas.ts`, `engagementModels.ts`, `process.ts`, `proof.ts`, `hireTalent.ts`, `jobSeekers.ts`, `solutions.ts`, `compliance.ts`; `company.ts` additions (`recruitingDomains`) | Urgent | 5 | content, infra | Backlog | hs-sde | HS-029. Blast radius: `company.ts` |
| HS-033 | Nav, header, footer v2; route moves and redirects (`/services/*`, `/careers`, legacy `?page_id=` map); delete retired routes; sitemap and robots | Urgent | 5 | infra, seo | Backlog | hs-sde | HS-031, HS-032. Blast radius: `SiteHeader.tsx`, `SiteFooter.tsx`, `layout.tsx` |
| HS-034 | Home v2 (`prd-home.md`) | High | 5 | page | Backlog | hs-sde | HS-030, HS-033 |
| HS-035 | `/jobs` search and list: GET filters, facet counts, sort, pagination, empty and no-match states, loading and error | High | 5 | page | Backlog | hs-sde | HS-032, HS-033 |
| HS-036 | `/jobs/[jobKey]` detail: canonical redirect, closed state, legal tail, similar roles, JobPosting JSON-LD | High | 5 | page, seo | Backlog | hs-sde | HS-035 |
| HS-037 | `/jobs/[jobKey]/apply` and `actions/apply.ts`: one-screen form, gated work-authorisation field, noindex | High | 5 | page, infra | Backlog | hs-sde | HS-036 |
| HS-038 | `/jobs/submit-resume` (re-point HS-016 form and action), `/jobs/faq` | High | 3 | page | Backlog | hs-sde | HS-032, HS-033 |
| HS-039 | `/fraud-alert` page and fraud notices on jobs, apply and contact | High | 2 | page, legal | Backlog | hs-sde | HS-032 |
| HS-040 | Hire Talent pages: overview, engagement models (table + anchors), skill areas (3-confirmed rule), how we work | High | 8 | page | Backlog | hs-sde | HS-030, HS-033 |
| HS-041 | `/hire-talent/request-talent` and `actions/request-talent.ts` with type prefill | High | 5 | page, infra | Backlog | hs-sde | HS-032, HS-033 |
| HS-042 | Solutions page (condensed, four gated sections, anchors) | Medium | 3 | page | Backlog | hs-sde | HS-030, HS-033 |
| HS-043 | Retire `services.ts` and `careers.ts` after their copy moves; remove dead section components only if unused | Medium | 1 | content | Backlog | hs-sde | HS-038, HS-040, HS-042 |
| HS-044 | About v2 and Contact v2 (topic selector, conditional company, `?topic=` prefill, offices block) | High | 5 | page, infra | Backlog | hs-sde | HS-030, HS-033 |
| HS-045 | Compliance pages: `/eeo`, `/accessibility`, `/privacy` rewrite with `#applicants` and `#california`, `/terms` update; EEO footer line; `.gov` link allowlist | High | 5 | page, legal | Backlog | hs-sde | HS-030, HS-032, HS-049 (wording) |
| HS-046 | QA gate v2: Playwright for all L1 routes, redirect table test, form tests, banned-terms grep (visa, W-2, C2C, E-Verify), axe, Lighthouse, 375px | Urgent | 5 | a11y, perf, infra | Backlog | hs-qa | HS-034 to HS-045 |
| HS-047 | Design review of all v2 pages | High | 3 | design | Backlog | hs-cdo | HS-046 |
| HS-048 | Sponsor: answer content requests C1 to C8 (Blockers by 2026-12-04, High by 2027-01-15) | Urgent | — | content | Todo | sponsor | HS-029 |
| HS-049 | Counsel review: EEO wording, accommodation contact, applicant privacy and California notice, resume retention, pay-transparency rule, federal contractor status (C5) | Urgent | — | legal | Todo | sponsor + counsel | HS-029 |

### HS-029 notes
Decisions taken in the PRDs that the sponsor should see: Hire Talent before Find Jobs in the nav; no job search on Home until 3 open roles; `/careers` and six service pages retired with redirects; Solutions cut entirely if no offering is confirmed; pay range on every posting by default; `.gov` outbound links allowed on legal pages.
