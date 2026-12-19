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

## Bugs (opened 2026-11-25)

| ID | Title | Priority | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-050 | Home footer: page scrolls past the end of the footer; wordmark cropped; copyright unreadable. Blast radius: `src/components/layout/SiteFooter.tsx`, `src/app/globals.css` (section 4e, footer hand-off animation only; no token changes). QA passed 2026-11-25; not committed; awaiting the sponsor's go to commit and hs-cdo visual sign-off. | Urgent | 2 | bug, component | In Review | hs-sde | — |
| HS-051 | Home hero floating card does not match reference A. Files: `src/components/home/HomeHero.tsx`, `src/content/homeHero.ts`; no blast-radius files. QA passed 2026-11-25; not committed; awaiting the sponsor's go to commit and hs-cdo visual sign-off. | Urgent | 2 | bug, component | In Review | hs-sde | — |

### HS-050 notes
Sponsor approved the fix 2026-11-25; verified in a browser on `http://localhost:5001/`.
- Finding 1 (main): the green flood circle (`[data-footer-circle]`, 600px scaled to 10x = 6000px) is clipped only horizontally by the footer (`overflow-x-clip`), so its lower half adds page height. At 1440x900 the footer ends at 21,442px but the document ends at 23,801px (2,359px of empty green, ending on a curved edge). At 390x844 the extra is 1,823px.
- Finding 2: the giant "horizon" wordmark is pushed down 18% and clipped by the card; about half the letter height is cut on desktop and nearly all of it at 390.
- Finding 3: the copyright line sits on top of the last letter of the wordmark (grey on green), unreadable.

Acceptance criteria:
- [ ] (a) At 1440x900 and 390x844 the document scroll height equals the footer's bottom edge, within 1px, with scroll-driven animation on, with reduced motion, and in a browser without scroll timelines
- [ ] (b) The flood still rises over the previous section as the footer enters, and the footer ends fully green
- [ ] (c) Wordmark and copyright placement match reference A's footer per `docs/design/v2/kora-replica.md` section 4 row 7 and `docs/design/research/kora-motion-and-flow.md` section 3.7; copyright readable (4.5:1) and not overlapping the letters
- [ ] (d) No horizontal scroll at 375
- [ ] (e) `npm run lint`, `typecheck` and `build` clean; Playwright check for (a) added to `tests/e2e/home.spec.ts`
- [ ] (f) hs-qa ticket-review before it is called done

### HS-051 notes
Sponsor asked for this fix 2026-11-25 with a screenshot of reference A's hero card beside ours. The outer cream frame and the photo tile already match in size.
- Finding 1: the text tile holds a compact job-search form that renders cramped (a "Keyword" label over a clipped input, an oversized green Search button inside a bordered pill) plus a text link. The reference has no form: a full-width hairline divider and, under it, one row with a large figure, a two-line grey label and a small cream arrow circle at the right.
- Finding 2: text tile padding is 14px against about 20px in the reference.
- Finding 3: the dark pill is about 23px tall against about 30px.
- Finding 4: no divider between the top block and the bottom row.
- Finding 5: the reference shows a white logo centred on the photo tile; ours has none.
- Content decisions (lead): the card stays the job-seeker door (chip "Open roles", the existing line, the whole card one link to `/jobs`). Horizon has no confirmed figure for the stat row and `jobs.ts` is empty, so the figure and the logo are sample content per `docs/design/v2/kora-replica.md` section 4a ("00", "Sample metric"), shown in review mode only. With the stat hidden (production), the bottom row shows an existing label ("Search jobs") with the same arrow circle. The job search leaves the hero card, which agrees with the HS-029 decision "no job search on Home until 3 open roles".
- Scope guard: `src/app/globals.css` and `tests/e2e/home.spec.ts` are owned by HS-050 while it is open and are not edited under this ticket.

Acceptance criteria:
- [ ] (a) At 1440x900 the card's structure, spacing, type sizes and colours match the reference's hero card as measured live; differences listed and explained
- [ ] (b) No form control inside the card; one link, one accessible name, visible focus ring, keyboard reachable
- [ ] (c) Sample figure and sample logo appear only with `HS_REVIEW=1` and never in a production build
- [ ] (d) The card still fits at 375 with no horizontal scroll
- [ ] (e) `npm run lint`, `typecheck` and unit tests clean
- [ ] (f) hs-qa ticket-review before it is called done

## About page replica (sponsor request, 2026-11-25)

| ID | Title | Priority | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-052 | About page rebuilt to reference A's About page. Supersedes the About half of HS-044's layout; HS-044's content rules still apply. Blast radius: `src/app/globals.css` only if Engineer A needs new hero rules, additive, no token changes | Urgent | 8 | page, design | In Progress | hs-sde (two engineers, exclusive files) | HS-027 primitives (in the working tree) |

### HS-052 notes
Sponsor, verbatim, 2026-11-25: "check the kora - About page and make the same for HST about page."

Reference page, seven sections at 1440 wide. New for us:
- Hero: photo frame, h1, lead, trust row.
- About Company: two-tone heading; cream story card beside a photo; two more photos; a three-figure stat row.
- Values / Philosophy: heading; four dark cards; chip, statement and paragraph.
- Team: green panel with two-tone heading, six expandable team rows in two columns, then a photo with a join block and dark pill.
- Reused from Home: Insights (`HomeResources`), final CTA (`HomeClose`), footer.

File ownership (exclusive):
- Engineer A: `src/app/about/page.tsx`, `src/content/about.ts`, `src/components/about/AboutHero.tsx`, `src/components/about/AboutStory.tsx`, `tests/unit/content.test.ts` where the About content shape changes.
- Engineer B: `src/components/about/AboutValues.tsx`, `src/components/about/AboutTeam.tsx`, new `src/content/aboutPeople.ts`.
- Lead (done): ten new image slots in `src/content/media.ts` and `tests/unit/media.test.ts`.
- Blast radius: `src/app/globals.css` only if Engineer A needs new rules for the hero; additive, no token changes.

Content mapping (decided by the lead):
- Hero: `about.h1`, `about.lead`; trust row = the engagement-model names as on the Home hero (no avatars, rating or logos).
- Story card: the approved "Our story" copy. The quote mark, signature line and logo ticker are sample content, review mode only.
- Stat row: real data only: founding year (gated), the count of engagement models, the skill-area count (C3 gate). Legal name, headquarters, India and the Offices facts render as one fact block under it, hidden when none shows; this block is a deliberate addition that the reference does not have.
- Values: the four `about.principles` items as the four dark cards; `principles.intro` as the statement.
- Team: Horizon has no confirmed leadership content (C15), so the six rows and the panel heading are sample or unconfirmed content, review mode only. The join block is real job-seeker copy pointing to `/jobs` or `/jobs/submit-resume`.

Conflict and resolution: `docs/product/prd-company.md` says About has no stats grid, logo wall or values list, and Leadership waits on C15. The sponsor's replica instruction and the sample-content rule (`docs/design/v2/kora-replica.md` section 4a) take precedence for layout. The PRD's intent is kept in production: a production build shows no sample figure, logo, quote attribution or team member, and no fact that is not confirmed.

Acceptance criteria:
- [ ] (a) At 1440x900 and 390x844, in review mode, each of the four new sections matches the reference's section in structure, spacing, type and colour; remaining differences listed and explained
- [ ] (b) A production build shows no sample content and still reads complete with every `company.ts` fact gated (prd-company.md About criteria still pass: no label without a value, no Offices heading when empty)
- [ ] (c) One h1, logical headings, axe clean on `/about`, visible focus rings, team rows operable by keyboard with `aria-expanded`
- [ ] (d) Reduced motion respected; no horizontal scroll at 375
- [ ] (e) Metadata and Organization JSON-LD unchanged
- [ ] (f) `npm run lint`, `typecheck`, unit tests and `build` clean
- [ ] (g) hs-qa review, then hs-cdo visual sign-off

## Logo adoption (sponsor, 2026-12-14)

Decision D2 (site mark) is not tracked in this backlog; it lives in `docs/design/design-system.md` (Wordmark, provisional) and the comment in `src/components/layout/Wordmark.tsx`. Recorded here: on 2026-12-14, after logo round 4, the sponsor wrote verbatim: "I think I like the first light logo" (concept 15, First light). Stated tentatively; the leading choice for D2, not a final sign-off.

| ID | Title | Priority | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-053 | Adopt the First light mark: Wordmark, favicon and app icon, Open Graph image, any other use of the ring mark | High | 3 | component, infra, seo | In Review (QA PASS 2026-12-14; not committed; awaiting sponsor go and D2 confirmation) | hs-sde, then hs-qa | hs-cdo spec `docs/design/v2/logo.md` |
| HS-054 | Open Graph image still draws the older ring mark: decide and update `src/app/opengraph-image.tsx` | Medium | 2 | seo, component | Todo (needs hs-cdo ruling first) | hs-cdo, then hs-sde | HS-053 |
| HS-055 | Home colour-contrast failures (axe, from HS-053 QA): 8 nodes at 1440, 5 at 375 | Medium | 3 | a11y, bug | Todo | hs-sde, then hs-qa | HS-050, HS-051, HS-052 (owning work) |

### HS-053 notes
TICKET: HS-053 — Adopt the First light mark across the site
Priority: High | Estimate: 3 | Labels: component, infra, seo
Status: In Review (was Backlog; hs-cdo verdict received 2026-12-14).

Record (2026-12-14):
- hs-cdo spec `docs/design/v2/logo.md`: verdict "Approved for implementation, provisionally".
- hs-sde implemented 2026-12-14: `src/components/layout/Wordmark.tsx`, `src/components/home/HomeProcess.tsx`, `src/components/home/DoorsScene.tsx`, `src/app/icon.svg` (new), `src/app/apple-icon.png` (new), `src/app/favicon.ico` (replaced). `SiteHeader.tsx` and `SiteFooter.tsx` untouched.
- hs-cdo added four logo tokens to `src/app/globals.css` as an additive block. Sequencing deviation: this was done BEFORE HS-050 and HS-051 were committed, contrary to the Sequencing note below (one ticket holds the file at a time). Additive only; recorded plainly, not waived.
- hs-qa ticket-review 2026-12-14: PASS, no P0 or P1. Lint, typecheck and vitest 207/207 from the engineer; production build verified by QA on a scratch copy (webpack) with the tokens emitted; axe on Home found no issue in the mark.
- Not run: e2e, Lighthouse, QA visual check of the ink and green surfaces, favicon in a dark browser. Criteria (d), (i) and (j, hs-cdo visual sign-off) therefore remain open.
- Criterion (c): `opengraph-image.tsx` not replaced; `logo.md` section 5 defers it pending an hs-cdo ruling. Moved to HS-054.
- Not committed. Awaiting the sponsor's go and his final confirmation of D2 (his words: "I think I like the first light logo").

### HS-054 notes
TICKET: HS-054 — Update the Open Graph image to the First light mark
Priority: Medium | Estimate: 2 | Labels: seo, component | Status: Todo
Description: `src/app/opengraph-image.tsx` still draws an older mark, so a share card would show it. HS-053 criterion (c) said to replace it; `logo.md` section 5 defers it pending an hs-cdo ruling. hs-cdo rules first (mark placement, colours via tokens), then hs-sde implements.
Acceptance criteria:
- [ ] hs-cdo ruling recorded in `docs/design/v2/logo.md`
- [ ] `opengraph-image.tsx` draws the ruled mark; no other file changed
- [ ] lint, typecheck, build clean; hs-qa review
Files to touch: `src/app/opengraph-image.tsx`
Dependencies: HS-053. Design: pending hs-cdo.

### HS-055 notes
TICKET: HS-055 — Fix colour-contrast failures on Home
Priority: Medium | Estimate: 3 | Labels: a11y, bug | Status: Todo
Description: QA P2 from the HS-053 review (2026-12-14). axe color-contrast failures on Home: 8 nodes at 1440, 5 at 375; none in the logo. Causes: reveal-animation text (measured mid-animation, may be a false positive; confirm after the animation settles), `text-ink/70` small text at 3.87:1, and `text-grey` captions in `HomeProcess`. Logged as a new ticket because it spans HS-050 to HS-052 Home work, none of which is committed. Token changes belong to hs-cdo.
Acceptance criteria:
- [ ] axe color-contrast clean on Home at 1440 and 375, or each remaining node justified
- [ ] small text meets 4.5:1; fixes via tokens only, no inline hex
- [ ] hs-qa review
Files to touch: `src/components/home/HomeProcess.tsx` and the components carrying `text-ink/70`; token change (if needed) by hs-cdo in `src/app/globals.css` (blast radius, one ticket at a time)
Dependencies: HS-050, HS-051, HS-052 committed first. Design: needs hs-cdo token ruling.

Description:
Sponsor, verbatim, 2026-12-14: "I think I like the first light logo" (concept 15, orb: glowing sky over a curved horizon, dark ground). The lead is putting it into the site so the sponsor and team can judge it live on the local dev server. `docs/design/v2/logo.md` (hs-cdo) is the source of truth for mark variants, tokens, wordmark type, sizes and favicon; this ticket restates no values. Artwork: `.gstack/browse-reports/2026-12-14-hst-logo-r4/FirstLight-light.svg`, `FirstLight-dark.svg`, `FirstLight-mono.svg` (viewBox 0 0 96 96). One deliverable, one PR. Nothing is committed or pushed without the sponsor's word.

Acceptance criteria:
- [ ] (a) `Wordmark.tsx` draws First light per `logo.md`; props and API unchanged unless the spec says otherwise; every call site still compiles and renders (`SiteHeader.tsx`, `SiteFooter.tsx`, `src/components/home/ProofTestimonials.tsx`, `HomeProcess.tsx`, `DoorsScene.tsx`, `HomeSeekers.tsx`, `HomeClose.tsx`)
- [ ] (b) Favicon and app icon per the spec (`src/app/favicon.ico` replaced; `src/app/icon.svg` and apple icon added as the spec lists)
- [ ] (c) The engineer searches `src` for every other drawing of the ring mark, including `src/app/opengraph-image.tsx`, and replaces each; the search command and result go in the PR
- [ ] (d) Renders correctly on light, ink and green surfaces (screenshots of each in the PR)
- [ ] (e) Visible at 375 px; header height and position unchanged, no layout shift
- [ ] (f) Decorative SVG is `aria-hidden`; the home link keeps its accessible name
- [ ] (g) Colours only through tokens; no inline hex in any component
- [ ] (h) The D2 comment in `Wordmark.tsx` records the sponsor's words and the date 2026-12-14, and that the choice is tentative
- [ ] (i) `npm run lint`, `typecheck`, `build`, unit and e2e all green
- [ ] (j) hs-qa review passes, then hs-cdo visual sign-off
- [ ] (k) Rollback: one-line note in the PR, "revert this PR's commit to restore the ring mark"

Files to touch:
- `src/components/layout/Wordmark.tsx` — new mark (blast radius: it feeds the header and footer)
- `src/app/favicon.ico`, new `src/app/icon.svg`, apple icon — per spec
- `src/app/opengraph-image.tsx` — only if it draws the old mark
- `src/app/globals.css` — only if the spec needs new tokens; blast radius, see sequencing

Sequencing: `src/app/globals.css` is blast radius and HS-050 and HS-051 also touch blast-radius files (QA-passed, uncommitted). If `logo.md` needs new tokens, hs-cdo makes that change, and only after the sponsor has committed HS-050 and HS-051, so one ticket holds the file at a time. If no tokens are needed, HS-053 does not touch `globals.css` and can proceed in parallel. `SiteHeader.tsx` and `SiteFooter.tsx` are expected to need no edit; if one does, the same rule applies.

Dependencies: hs-cdo spec and green signal in `docs/design/v2/logo.md`.
Design: pending hs-cdo, "Approved for implementation" in `docs/design/v2/logo.md`.

## Theme v3 (sponsor decision, 2026-12-14)

### Decision 2026-12-14
Sponsor, verbatim: "I dont like the current theme and hero of the horizon website we need to go the new theme from the website I shared with you." This is findings-pass scope (c): a full restyle toward the template's look.

- Supersedes: the "replicate reference A exactly" direction; `docs/design/v2/kora-replica.md` and the v2 hero ruling as the site's look; HS-026 (design system v2) as the token source; HS-027 (implement v2 look), HS-028 (its QA gate), HS-031's visual half; HS-050, HS-051, HS-052 as final looks (their fixes and QA stay valid as the restore point). `docs/design/v3/direction.md` (hs-cdo) is the source of truth for the new look; this file does not restate its values.
- Does not change: content model (HS-032), routes and redirects, forms and actions, the First light logo (HS-053), the HS-029 IA and PRDs, copy rules.
- Survives: original work only (no template video, images, icons, copy, code or fonts as identity); rule 9 (no unprovable logos, statistics, ratings, badges: the ticker and proof slots stay empty or sample-in-review-mode); the quality bar; one blast-radius ticket at a time.
- No tokens move and no visual code is written until the sponsor approves the first screen (the study at `.gstack/browse-reports/2026-12-14-armory-template/hero-study/hero-v3.html`). Blocker label below: "BLOCKED: first screen".

| # | Ticket | Pri | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-056 | v3 theme direction and tokens | Urgent | 5 | design, infra | Backlog (direction doc In Progress; tokens BLOCKED: first screen) | hs-cdo | none |
| HS-057 | Home hero in v3: the reference hero's own animation (video, load choreography, moving strip, button motion), plus Home-only night header | Urgent | 8 | component, page | In Review (built and shown 2026-12-14; hs-qa PASS; sponsor verdict pending) | hs-sde, then hs-qa | HS-056 direction amendment and additive hero token block (hs-cdo) |
| HS-058 | Header and menu overlay in v3 | High | 5 | component, infra | Backlog, BLOCKED: first screen | hs-sde, then hs-qa | HS-056 | Note: the Home-only night header (logo left, menu icon right, dark backing after 80 px) moved into HS-057. HS-058 keeps the menu overlay restyle and the header on all other pages. Added scope: menu focus behaviour on all pages (the working-tree menu is a disclosure that does not trap focus; it was a modal dialog at HEAD, so restore trap, Escape and focus return) and removal of the Home menu stopgap from HS-057. Update 2026-12-14: the full 2 x 2 menu overlay on the night header (block H) is In Progress, built together with HS-059 by one engineer. The default header and its menu on other pages stay Backlog, BLOCKED: first screen. Update: the menu overlay and header theme are built and live on the night header; In Review, QA pending. Default header and menu on other pages stay Backlog.
| HS-059 | Footer on all pages (block G) and shared primitives | High | 8 | component, infra | In Review (built 2026-12-14; QA pending; blast radius `SiteFooter.tsx`) | hs-sde, then hs-qa | HS-056 |
| HS-060 | Home below the hero in v3: blocks A to F and the Home composition per `docs/design/v3/direction.md` section 9.0 | Urgent | 8 | page | In Review (built and switched over on Home 2026-12-14; hs-qa PASS with follow-ups; awaiting the sponsor's look) | hs-sde, then hs-qa | HS-056 day and dot tokens (done by hs-cdo), HS-057 |
| HS-061 | Restyle Hire Talent group | High | 5 | page | Backlog, BLOCKED: first screen | hs-sde, then hs-qa | HS-059 |
| HS-062 | Restyle Jobs group (list, detail, apply, resume, FAQ) | High | 5 | page | Backlog, BLOCKED: first screen | hs-sde, then hs-qa | HS-059 |
| HS-063 | Restyle About, Solutions, Contact | Medium | 5 | page | Backlog, BLOCKED: first screen | hs-sde, then hs-qa | HS-059 |
| HS-064 | Restyle legal and fraud-alert pages | Medium | 2 | page | Backlog, BLOCKED: first screen | hs-sde, then hs-qa | HS-059 |
| HS-065 | Commit the current tree (HS-050, 051, 052, 053 and the rest) as the restore point | Urgent | 1 | chore | Backlog, BLOCKED: sponsor go (rule 10) | hs-sde | none |

Points: restyle HS-056 to HS-064 = 51; with HS-065 = 52.

### Decision 2026-12-14, second entry (first screen rejected)
Sponsor, verbatim, after seeing the study: "nope I dont approve. I want you to do everything possible to grab the same animation inthat reference hero in our website."
- Rejects: the study's drawn scene (`hero-v3.html`) as the hero. The first-screen approval gate for the hero is replaced by this instruction.
- Orders: the Home hero uses the reference hero's own animation (video, load choreography, moving strip, button motion), with measured values in `.gstack/browse-reports/2026-12-14-armory-template/hero-motion-spec.md`. The video is hot-linked behind `useReferenceImages` under the sponsor's sample ruling and is never published without a licence. hs-cdo amends `docs/design/v3/direction.md` and adds an additive hero token block to `src/app/globals.css`.
- HS-057 proceeds now. Everything below the hero stays in the old theme until HS-060; the other v3 tickets remain blocked.
- No commit was approved. A restore snapshot (patch plus untracked files, no commit) is at `.gstack/browse-reports/2026-12-14-armory-template/restore/`. HS-065 stays blocked on the sponsor's go.

### HS-057 detail
Scope: hero per the motion spec; Home-only night header (logo left, menu icon right, dark backing after 80 px of scroll) because the reference's header is part of the hero load animation. Menu overlay and other pages stay in HS-058.
Acceptance criteria:
- [ ] (1) Video plays muted and looped behind the hero with the reference's filter and mask
- [ ] (2) Each load animation matches the measured table in `hero-motion-spec.md` (element, offset, delay, spring)
- [ ] (3) The strip moves at 25 px/s and loops without a seam
- [ ] (4) Button hover matches the spec
- [ ] (5) A visible pause control stops the video and the strip
- [ ] (6) Reduced motion shows a still hero (no video playback, no strip movement, no load animation)
- [ ] (7) Both doors are present and reachable by keyboard
- [ ] (8) 375 px has no horizontal scroll
- [ ] (9) No hex codes in components; values come from tokens
- [ ] (10) The video URL lives only in `src/content/media.ts`, behind `useReferenceImages`
- [ ] (11) Home swaps to the new hero in one step at the end, so the page is never half-built
- [ ] (12) `npm run lint`, `typecheck` and unit tests green
- [ ] (13) Rollback note in the PR points at the restore snapshot above
- [ ] (14) hs-qa PASS, then hs-cdo green signal
Files it may touch: `src/components/home/HomeHero.tsx`, `src/content/homeHero.ts`, `src/content/media.ts`, a Home-only night header component. Blast radius: `src/components/layout/SiteHeader.tsx` and `src/app/layout.tsx` only if unavoidable, and then alone. Only hs-cdo edits `src/app/globals.css`.

### Decision 2026-12-14, third entry (whole page)
Sponsor, verbatim, after seeing the built hero: "not just hero , see if we can capture the other parts of the page. I dont like the green things in this current page". The hero drew no objection but is not yet approved: HS-057 is built and shown, verdict pending.
- Orders: Home below the hero takes the reference's own blocks carrying confirmed content, per `docs/design/v3/direction.md` section 9.0 (A to H, hs-cdo green signal): A two doors on the dotted ground; B engagement models in the split with the reference's video; C process as a tab bar; D For IT professionals as a row list; E FAQ split; F closing band over the reference's video with both doors; G footer on all pages; H the 2 x 2 menu overlay on the night header. Not carried: statistics, showreel, product mock, dashboards, tool logos. The four review-only sample sections (testimonials, featured role, skill panel, resources) come off Home and return only if the sponsor asks. Green leaves the page UI; the logo keeps its colours.
- Measurements: `.gstack/browse-reports/2026-12-14-armory-template/body/body-spec.md`. HS-065 stays blocked on the sponsor's go; nothing committed.

### HS-060 detail (blocks A to F)
- [ ] A two doors: positions and type match body-spec.md; both doors are links, keyboard reachable
- [ ] B engagement models: split layout and video match body-spec.md; video only behind `useReferenceImages`
- [ ] C process tab bar: matches body-spec.md; tabs advance every 7 s; auto-advance pauses on hover, focus and when the tab is hidden, and stops under reduced motion; arrow keys move between tabs
- [ ] D For IT professionals row list: one row per item; hover state matches body-spec.md
- [ ] E FAQ split: one accordion item open at a time; button semantics, `aria-expanded`
- [ ] F closing band: video behind `useReferenceImages`, both doors present
- [ ] The four sample sections are off Home; no statistics, logos or ratings appear
- [ ] No green computed on Home outside the logo (check computed styles); no hex in components
- [ ] One `h1`; headings logical; 390 and 375 have no horizontal scroll; reduced motion shows a still page
- [ ] Copy from `src/content/*.ts`; videos' URLs only in `src/content/media.ts`
- [ ] `npm run lint`, `typecheck` and unit tests green; Home switched in one step at the end; hs-qa PASS, then hs-cdo green signal
Files: `src/app/page.tsx`, `src/components/home/*`, `src/content/home*.ts`, `src/content/media.ts`. `globals.css`: hs-cdo only.

### HS-059 and HS-058 detail (2026-12-14)
- HS-059 now: footer on all pages (block G) per direction section 9.0, no green, giant wordmark kept and the HS-050 hand-off kept; blast radius `SiteFooter.tsx`, one ticket at a time; criteria: axe clean, 375 no horizontal scroll, lint, typecheck, unit tests green, hs-qa then hs-cdo.
- HS-058 menu part: the full 2 x 2 overlay on the night header only; criteria: focus trap, Escape closes and returns focus, page inert while open, links from `src/content/nav.ts`, 375 works, reduced motion; supersedes the HS-057 stopgap on Home. Other pages unchanged.

### HS-057 result (2026-12-14)
- Built by hs-sde: `src/components/home/NightHero.tsx`, `NightHeroMotion.tsx`; `src/components/layout/NightHeader.tsx`, `HeaderSwitch.tsx`; preview route `src/app/system/hero/`; Home switched in `src/app/page.tsx`. Blast-radius change limited to `SiteHeader.tsx` (wrapped in HeaderSwitch). The old `HomeHero` file is kept. Nothing committed; the restore snapshot is unchanged.
- hs-qa ticket-review (working tree): no P0 or P1. Lint and typecheck clean; vitest 207/207; Playwright desktop on `hero-card-footer-qa` and `home` specs 10 passed, 1 failed (the HS-051 card test, expected because the card left the hero). axe on Home found nothing in the hero, statement or night header; the remaining contrast nodes are the lower-page ones under HS-055. Not run: production build, Lighthouse, the 375 e2e project, `smoke.spec.ts`.
- hs-cdo rulings applied after the build (hs-sde in progress): strip names set as 20 px Manrope wordmarks in the on-night colour instead of the 11 px mono label; a Home menu stopgap (panel flush under the header, night scrim, page inert while open) until HS-058.
- Gate dates unchanged.

| # | Follow-up | Pri | Pts | Labels | Status | Owner | Blocks |
|---|---|---|---|---|---|---|---|
| HS-066 | Home hero video delivery: poster image, `preload="metadata"` or deferred source, no download under reduced motion or Save-Data, then a mobile Lighthouse run (90+). Licence point: the video is the template maker's file, hot-linked for the local sample only; it needs a licence or replacement footage before launch. hs-qa rated P2, rising to P1 if mobile performance is under 90 | High | 3 | perf, content | Backlog (scope extended 2026-12-14: two more reference videos for blocks B and F, hot-linked for the local sample under the same terms; same licence or replacement decision) | hs-sde, then hs-qa; sponsor decides licence or footage | Any public launch; Gate 3 | Addendum 2026-12-14: add the four HS-073 row pictures (about 930 KB as served, desktop only, loaded on first scroll) to the licence and delivery list.
| HS-067 | Retire or rewrite the "Home hero card (HS-051)" e2e test in `tests/e2e/hero-card-footer-qa.spec.ts` for the new hero | Medium | 1 | chore, a11y | Backlog | hs-sde, then hs-qa | A green e2e run |
| HS-068 | v3 type tokens: move the hero's arbitrary font sizes and positions into tokens once hs-cdo defines the v3 type scale. Blast radius: `src/app/globals.css` (hs-cdo edits only) | Medium | 2 | infra, design | Backlog | hs-cdo, then hs-sde | HS-056 type scale; closes the no-arbitrary-values bar on Home |

### HS-060, HS-059 and HS-058 menu results (2026-12-14)
- HS-060 (blocks A to F): built and switched over on Home; In Review. hs-cdo reviewed the built page and five fixes were applied: statement and doors merged into one section; original block illustrations (drawn by the lead, approved by hs-cdo) replace the numbered placeholders; process panel shows the large step number; job-seeker rows carry hs-cmo descriptions; the header takes the theme of the section under it. hs-qa ticket-review: PASS with follow-ups, no P0 or P1; axe zero violations on Home at 1440, 390 and 375; lint and typecheck clean; vitest 207/207; unconfirmed content gated to review mode (read from code). Not run: production build, Lighthouse, focus-ring and contrast inspection by eye, the media-off fallback, `smoke.spec.ts`.
- HS-059 footer (all pages) and the HS-058 menu overlay plus header theme: built and live; lint, typecheck and vitest clean per hs-sde; checked on the live site by the lead; hs-qa review running. In Review, QA pending.
- Nothing committed; HS-065 stays blocked on the sponsor's go. Gate dates unchanged.

| # | Follow-up | Pri | Pts | Labels | Status | Owner | Notes |
|---|---|---|---|---|---|---|---|
| HS-069 | Rewrite `tests/e2e/home.spec.ts` for the new Home blocks and footer (seven specs per project fail because they assert the old sections and footer); do together with HS-067 | High | 3 | chore, a11y | Backlog | hs-sde, then hs-qa | Blocks a green e2e run |
| HS-070 | Decide where the job-alerts sign-up returns: the form that sat in the old footer is no longer rendered (`JobAlertsForm.tsx` and its action are unused); options include the Jobs page or the closing band | Medium | 1 | content, decision | Backlog | hs-pm and sponsor decide, then hs-sde | Sponsor decision; do not delete the component until decided |
| HS-071 | Review-only sample sections (testimonials, featured role, skill panel, resources) are off Home; return in the reference's testimonial and article layouts only if the sponsor asks | Low | 5 | component, content | Backlog, BLOCKED: sponsor ask, and confirmed proof (rule 9) | hs-cdo, then hs-sde | Placeholder only |
| HS-072 | Design polish: the header's light backing over the split section's dark video half reads grey; the day button's label sits tight against its icon block when long ("Submit your resume") | Low | 2 | design, component | Backlog | hs-cdo rules, then hs-sde | Tokens by hs-cdo only |

Inner pages (About, Jobs, Hire Talent, Solutions, Contact, legal) are still in the old theme with the new footer; HS-061 to HS-064 cover them and stay blocked on the sponsor's verdict on Home.

### Decision 2026-12-14, fourth entry (motion parity)
Sponsor, verbatim, about the Home job-seeker row list, with a screenshot of the reference's case-study rows: "I think this section is not in colour. Add the same image from this webiste to ours. in this section on mouse hover it must come. Check likewise what ever animation are there we need all of them in this webiste."
- Orders: HS-073. Out of scope, recorded as sponsor questions: the reference's count-up numbers and statistics gauges (need confirmed Horizon numbers, rule 9); its testimonial cards, ticker and article cards (sections not on Home, see HS-071). Gate dates unchanged.

TICKET: HS-073 - Home, footer and menu: motion parity with the reference
Priority: Urgent | Estimate: 8 | Labels: component, page, infra
Status: In Progress (2026-12-14) | Owner: hs-sde, then hs-qa
Spec: `.gstack/browse-reports/2026-12-14-armory-template/anim-audit/motion-audit.md`

Acceptance criteria:
- [ ] (1) Job-seeker rows (block D): on hover and keyboard focus the reference's own colour image fades in over column 1, the column-1 index turns white, the arrow shifts right, wash as now. Images hot-linked behind `useReferenceImages` in `src/content/media.ts`; nothing downloaded into the repo; added to HS-066's licence list
- [ ] (2) Staggered in-view fades as measured: rows (D), model items (B), tab segments and panel (C), FAQ panel (E), closing band lines and buttons (F); opacity only, once; reduced motion and no-JS render at rest
- [ ] (3) Buttons: the reference's marching double-chevron icon loop at rest (14 frames, 200 ms each), stopping on hover; hover travel as measured for both variants; paused under reduced motion
- [ ] (4) Tab segments brighten on hover; footer links: arrow slides in and label shifts on hover; menu: the two halves drop in from above on open and rise on close; menu links: arrow slides in on hover; menu icon bars cross
- [ ] (5) No new tokens or hex; lint, typecheck and vitest clean; no horizontal scroll at 375; axe clean on Home; hs-qa PASS, then hs-cdo green signal

Files to touch: `src/components/home/**`, `src/components/layout/NightMenu.tsx`, `NightHeader.tsx`, `src/components/layout/SiteFooter.tsx` (blast radius; HS-059 is already built on it, so this ticket holds it alone), `src/content/media.ts`, `src/content/home.ts`, `src/lib/motion.ts`.
Dependencies: HS-059, HS-060 (built). Design: hs-cdo ruling in `docs/design/v3/direction.md`.

### Results 2026-12-14 (HS-073, HS-059, HS-058 menu)
- HS-073: In Review, awaiting the sponsor's look; nothing committed. Built by two hs-sde engineers plus a fix round: row hover pictures (four of the reference's own, hot-linked behind `useReferenceImages`), white centred index, double chevron travel; staggered scroll-in fades in blocks B to F; marching double-chevron icon in every door button with measured hover for both tones; tab hover; footer link arrow; menu halves dropping in and rising out; menu link arrow; 30 degree icon cross.
- hs-qa: PASS with follow-ups, no P0 or P1. axe zero violations on Home at 1440 and 375 with the menu closed and open, and on the /about footer. Reduced motion and JavaScript-off leave 0 of 40 fade elements hidden. lint and typecheck clean, vitest 207/207. P2 (fourth process tab invisible at phone width) fixed and re-measured: 0 of 40 hidden after a full scroll at 390 and 1440. P3: the four row pictures weigh about 930 KB as served, loaded on first scroll at desktop only (none at 375); added to HS-066's licence and delivery list.
- hs-cdo: first verdict "revise", five fixes (hidden content at 390, day button spacing, rows at 190, index centred, pause control stops the chevron loops), all applied and measured; re-review running. Not run: e2e (HS-069), Lighthouse, production build.
- HS-059 footer and HS-058 menu: hs-qa PASS with follow-ups, no P0 or P1; axe zero violations on header and footer on /about, /jobs, /contact at 1440 and 375. Status stays In Review pending the sponsor's look.
- The four footer and hero-card e2e specs that assert the old footer belong to HS-069.
- Gate dates unchanged.

| # | Follow-up | Pri | Pts | Labels | Status | Owner |
|---|---|---|---|---|---|---|
| HS-074 | Menu accessibility (P3): the open menu's Tab cycle includes the skip link and the overlay has no dialog role or name; decide and fix | Medium | 1 | a11y | Backlog | hs-sde, then hs-qa |
| HS-075 | Footer content check: the old footer's Services column is gone and `company.social` is empty so no social links render; confirm both are intended (sibling of HS-070) | Medium | 1 | content, decision | Backlog | hs-pm, sponsor |

Open sponsor questions (asked 2026-12-14, no answer yet):
- Add the reference's count-up numbers row? It needs three confirmed Horizon figures (rule 9).
- Do testimonials and articles sections return once real content exists (HS-071)?

### Decision 2026-12-14, fifth entry (round 3: nav, menu, copy)
Sponsor, verbatim (three screenshots came with it: image 4 our hero's four index links, image 5 the reference with its menu open, image 6 our page with its menu open):
> I feel like image 4 should be in the nav bar rather than on the hero side, so we can use that
> space for something else.
> When we compare images 5 and 6, we can see a significant difference. We need to address it, and
> I don't want a background that's entirely solid color. We need to come up with a better solution.
> The wording also needs a lot of work. The page we're building for our website isn't very good, so
> we need to improve the copy, especially this section:
> - Employers bring us the roles
> - IT professionals bring us the skills
> We need to elaborate on this and make sure it closely resembles, or exactly matches, the wording
> on the reference website. Aim for four to five lines so it looks good with the scroll animation.
> We need to take care of these small details before moving forward. Please fix everything, and
> make sure multiple SD agents are working on it in parallel.
Spec: `.gstack/browse-reports/2026-12-14-armory-template/round3/spec.md`. Gate dates unchanged.
Flag on HS-078: "exactly matches the reference's wording" conflicts with CLAUDE.md rule 8 (nothing borrowed, no copy from another site) and rule 9. HS-078 writes original Horizon copy in the same shape and length; the sponsor confirms if he wants otherwise.

| # | Ticket | Pri | Pts | Labels | Status | Owner |
|---|---|---|---|---|---|---|
| HS-076 | Home header: the four index links move from the hero into the nav bar | High | 3 | component | In Progress; waits on hs-cdo's placement ruling in `direction.md` | hs-sde, then hs-qa |
| HS-077 | Menu overlay: parity with the reference (pictures, paper panel, resting arrows, foot lines) | High | 3 | component | In Progress | hs-sde, then hs-qa |
| HS-078 | Home copy pass: a four-to-five line statement and tighter section copy | High | 3 | content | In Progress | hs-cmo writes, hs-sde implements |

HS-076 criteria:
- [ ] The links leave the hero; the bar shows Hire Talent, Find Jobs, Solutions, Company with correct hrefs at desktop widths and hides them below lg (the menu holds them)
- [ ] They follow the header's light and dark themes; keyboard order logo, links, menu; current-page state
- [ ] No layout shift; the freed hero space stays clear
- [ ] lint, typecheck, vitest clean; axe clean; hs-qa PASS, then hs-cdo
Files: `src/components/layout/NightHeader.tsx`, `src/components/home/NightHero.tsx`, `src/content/nav.ts`.

HS-077 criteria (spec section 2):
- [ ] Left half and bottom-right panel carry the reference's two pictures with the measured filter and blend, hot-linked behind `useReferenceImages`, added to HS-066's licence list
- [ ] Top-right panel is white under grain; no entirely solid background
- [ ] Every link shows its arrow at rest, with the measured swap on hover and focus
- [ ] Date at the foot of the right half; the address line only through the confirmed or review-mode gate; no social squares
- [ ] Focus trap, inert, Escape and the drop-in motion unchanged; contrast 4.5:1 for all text over the pictures; hs-qa PASS, then hs-cdo
Files: `src/components/layout/NightMenu.tsx`, `src/content/media.ts`, `src/content/nav.ts`.

HS-078 criteria:
- [ ] The statement runs four to five lines at 1440 and the scroll fill covers all of it
- [ ] Every changed line is true and carries no unconfirmed claim (rule 9); no wording copied from the reference (rule 8)
- [ ] Copy lives in `src/content` only; no heading order change; hs-qa PASS
Files: `src/content/home.ts`, `src/content/homeHero.ts`, `src/components/home/night/DoorsBlock.tsx` if the statement layout needs it.

### Decision 2026-12-14, sixth entry (statement block parity)
Sponsor, verbatim, with two screenshots (the reference's statement block and ours): "Look at how different these are. Make sure they look very similar. Add the icons or whatever is needed to make them look better. Don't add a small, unnecessary icon that looks bad in front of the words "two doors." Make it look better." Gate dates unchanged.

TICKET: HS-079 [In Review] - Home statement block and running text: parity with the reference
Priority: High | Estimate: 3 | Labels: component, page | Status: In Review | Owner: hs-sde, then hs-qa
Measured: `.gstack/browse-reports/2026-12-14-armory-template/round3/blockA/` (`blockA.json`, `side-by-side.png`)
Acceptance criteria:
- [ ] Block A has no label row; a row of four 54px round icon badges sits above the statement as in the reference, with original Horizon icons (no third-party logos)
- [ ] Statement, paragraph and cells keep the reference's measured gaps
- [ ] Running text in the v3 Home blocks is weight 300 where the reference's is (ours inherits 600)
- [ ] The section-label mark in the other blocks is the reference's hatch, not the arc
- [ ] The statement is readable with JavaScript off (absorbs the HS-078 P3); axe clean; no new tokens
Files: `src/components/home/night/**`.

### Round-3 review results (2026-12-14)
- HS-076: hs-qa PASS; hs-cdo green once the link gap is 28 (was 32; the last link overran the 1080 line by 6px). Fix round running. One prop line was added to `src/components/layout/SiteHeader.tsx` (blast radius) to pass the links from the server.
- HS-077: hs-qa PASS with follow-ups (menu contrast not measured by QA; two unlabelled nav landmarks, P3). hs-cdo "revise": scrim token lowered to 0.25, top-right panel to `--color-mist` under grain, link hover weight 700. Fix round running.
- HS-078: hs-qa PASS, hs-cdo green. Statement: "Employers bring us the role. IT professionals bring us their skills. We don't just pass resumes along, we match each person to the role." Open for the sponsor: confirm the practice claim in the last sentence (rule 9) or pick one of hs-cmo's two alternates in `round3/copy-pass.md`. P3 (JavaScript off shows unfilled grey) moved into HS-079.
- All three: lint and typecheck clean, vitest 207/207, axe zero violations on Home at 1440 and 375 with the menu closed and open, and on /hire-talent. e2e: the same seven old-Home specs fail (HS-069), none new.
- Open sponsor question: which of hs-cdo's three options fills the freed hero space (`docs/design/v3/direction.md` section 7a).

### Round-3 updates and HS-080 (2026-12-14)
TICKET: HS-080 [In Review] - Surface texture parity: grain over every section
Priority: High | Estimate: 2 | Labels: component, design | Status: In Review | Owner: hs-sde, then hs-qa
Measured by the lead (`round3/compare/`): the reference lays an opaque speckle tile at 13% over each section's content, so its white sections render at 229 and its night sections at 12; ours render at 251 and 18.
Acceptance criteria:
- [ ] Our own tile (not the reference's file) with matching statistics, laid over content
- [ ] Light sections 229 plus or minus 2, night sections 12 plus or minus 1.5, measured from screenshots
- [ ] One tile definition instead of two (`night/Grain.tsx` and `layout/NightLayers.tsx`)
- [ ] Menu top-right panel back to `--color-day`; menu contrast re-measured (HS-077 figures below are provisional)
- [ ] Clicks and focus rings unaffected; hs-qa PASS, then hs-cdo
Files: `src/components/home/night/Grain.tsx`, `src/components/layout/NightLayers.tsx`, `src/components/layout/NightMenu.tsx`.

HS-079 added criteria:
- [ ] Statement column fluid like the reference (left 25% + 30px, width 50% minus 60px; 893px at a 1905 window)
- [ ] Paragraph and section blurbs min(column, 700px)
- [ ] Statement copy lengthened by hs-cmo to about the reference's 207 characters, reads five lines at 1905 (rule 9 and rule 8 still apply)
- [ ] Badge pitch 39; hatch mark drawn at its natural ratio and clipped (first attempt squeezed it into a smudge); row arrow 20 x 19 like the reference
HS-079 first round built and measured at 1440 (badges, no label, text weight 300, no-JS statement filled); lint and typecheck clean, vitest 207/207.

Fix rounds done:
- HS-076: link gap 28, "Company" ends at 1074 at 1440; at 1024 the links span 512 to 866; pause control lifted 64px on phones in review mode. lint and typecheck clean, vitest 207/207.
- HS-077: mist panel, hover weight 700, one `nav` named "Main menu" (no unnamed landmarks left on Home). At scrim 0.25 the statement measures 3.11:1 at 1440 and 3.32:1 at 1024 against a 3:1 floor; kicker 6.1 or more; date 10.7 or more; all to be re-measured after HS-080. lint and typecheck clean, vitest 207/207.
- Open with hs-cdo: header backing (the reference has none) and the footer wordmark (the reference shows the whole word in grey with the copyright under it).
- Gate dates unchanged.

### hs-cdo rulings 2026-12-14 (`docs/design/v3/direction.md` section 7b)
TICKET: HS-081 [In Review] - Header without a backing bar; links hide on scroll down
Priority: High | Estimate: 2 | Labels: component | Status: In Review | Owner: hs-sde, then hs-qa
Acceptance criteria:
- [ ] No fill, blur or edge on the header at any scroll position; logo and menu icon float and switch colour by section (300ms)
- [ ] The four links show under 80px of scroll and on an upward scroll of 8px or more; they hide on downward scroll (opacity 0, up 8px, 200ms, no pointer events)
- [ ] Keyboard focus on a link brings the row back
- [ ] Reduced motion and JavaScript-off handled; link contrast at the top of each page measured; hs-qa PASS, then hs-cdo
Files: `src/components/layout/NightHeader.tsx`.

TICKET: HS-082 [In Review] - Footer wordmark shown whole, copyright under it
Priority: Medium | Estimate: 1 | Labels: component, infra | Status: In Review | Owner: hs-sde, then hs-qa
Acceptance criteria:
- [ ] "horizon" fitted to the page width minus 40px each side and never cut, 390 to 1905
- [ ] Copyright under it in Geist Mono 13, centred, 24px below the word and 24px above the page bottom
- [ ] Nothing else moves; the footer test still passes; hs-qa PASS, then hs-cdo
Files: `src/components/layout/SiteFooter.tsx` (blast radius, this ticket only).

- HS-080 note: hs-cdo confirmed the grain ruling (own opaque speckle tile over content at 0.13; `--color-day` stays white; menu panel back to `--color-day`; hs-qa re-measures contrast with the overlay in place).
- HS-079 note: hs-cmo's 211-character statement and 134-character paragraph are in build; the practice claim in the last sentence is still open for the sponsor.

### Results (2026-12-18): HS-079, HS-080, HS-081, HS-082
- All four built; status In Review. hs-cdo green after one HS-076 header revise: a square, feathered backing behind the links, logo and icon once the page is scrolled past 80px (`direction.md` 7b item 2), which refines HS-081's "no backing" criterion.
- hs-qa: PASS with follow-ups, no P0 or P1. Every interactive element still takes clicks with the grain over the content. axe zero violations with the menu open or closed at 1440, 390 and 375. lint and typecheck clean; vitest 207/207.
- A pixel contrast pass is running. Header worst contrast: links 5.38:1, logo 8.41:1. Scrim token now 0.35. Mono text is weight 300 (Geist Mono loaded as a variable font).
- Gate dates unchanged.

### Decision 2026-12-18, first entry (all pages follow the landing page)
Sponsor, verbatim: "I want to review the rpa technology.com site and its pages for inspiration. Use that content to inform our HST website, ensuring all pages align with the landing page. Apply the same color scheme and components across every page. Assign this task to the team and begin work." He clarified the site is https://rpatechnologyinc.com/.
- Plan: `docs/design/v3/pages.md` (hs-cdo). Supersedes HS-061 to HS-064 (page-by-page restyle) with the batches below; HS-060 remains the Home body. Every ticket gets hs-qa and an hs-cdo review at 1440 and 390 before its PR.
- Constraints: that site is inspiration only (rule 8, no copying of copy, images or code); every fact taken from it is a `confirm` item until Horizon confirms it (rule 9).
- Gate risk: Gate 2 (2026-12-18) approved the direction; inner-page designs now follow `pages.md`, not separate mockups. Roughly 39 pts start before the 2026-12-24 freeze; batches 1 to 4 run in parallel after batch 0. Launch 2027-02-16 holds if batch 0 merges before the freeze. No dates changed.

| # | Ticket | Pri | Pts | Labels | Status | Owner | Depends on |
|---|---|---|---|---|---|---|---|
| HS-083 | Content review of rpatechnologyinc.com: structure, page list, wording patterns, confirm list for the sponsor | High | 3 | content | In Progress | hs-cmo | none |
| HS-084 | Batch 0a: NightHeader on every route via `HeaderSwitch.tsx`, plus the shared `PageHero`. Blast radius: `SiteHeader.tsx`, `HeaderSwitch.tsx`, `NightHeader.tsx` | Urgent | 5 | component, infra | In Progress | hs-sde, then hs-qa | HS-081 |
| HS-085 | Batch 0b: Home blocks take content as props (`RowList`, `Cells`, `FaqSplit`, `CloseBand`, `ModelsSplit`, `ProcessTabs`, statement head); new `Prose`, `FactRail`, `CompareTable`. Home must look unchanged | Urgent | 8 | component | In Progress | hs-sde, then hs-qa | HS-084 |
| HS-086 | Batch 0c: `FormSplit` and v3 styling in `FormParts` and `FormField`; form logic unchanged | High | 3 | component | In Progress | hs-sde, then hs-qa | HS-084 |
| HS-087 | Batch 1 Hire Talent: /hire-talent, /engagement-models, /how-we-work, /skill-areas | High | 5 | page | To Do | hs-sde, then hs-qa | HS-085, HS-083 |
| HS-088 | Batch 2 Jobs: /jobs, /jobs/[key], /jobs/faq, /fraud-alert | High | 5 | page | To Do | hs-sde, then hs-qa | HS-085, HS-083 |
| HS-089 | Batch 3 Forms: /contact, /hire-talent/request-talent, /jobs/[key]/apply, /jobs/submit-resume | High | 5 | page | To Do | hs-sde, then hs-qa | HS-085, HS-086, HS-083 |
| HS-090 | Batch 4 Company and legal: /about, /solutions, /privacy, /terms, /accessibility, /eeo | Medium | 5 | page | To Do | hs-sde, then hs-qa | HS-085, HS-083 |

Acceptance for every batch ticket: blocks and content sources exactly as the routes table in `pages.md`; copy only from `src/content/*.ts`; each batch edits only its own `src/app/**/page.tsx` files and sends shared-block changes back to the batch 0 owner; no new tokens or hex; one `h1`; 390 and 375 without horizontal scroll; axe clean; lint, typecheck, vitest green; hs-qa PASS, then hs-cdo green. Points total 39.

### Acceptance criteria (every ticket also: lint, typecheck, build clean; axe clean; reduced motion respected; 375px no horizontal scroll; hs-qa PASS; hs-cdo green signal against `docs/design/v3/direction.md`)
- HS-056: (a) `direction.md` states tokens, type, grid, motion, header/menu, hero, button, section rhythm, and an explicit verdict on the study; (b) the sponsor approves the first screen in writing; (c) only then are tokens written to `src/app/globals.css`, additive first, old v2 tokens removed in HS-059; (d) no value copied from the template's assets; (e) contrast pairs listed and checked at 4.5:1. Blast radius: `src/app/globals.css` (hs-cdo only).
- HS-057: (a) matches the approved first screen at 1440 and 390; (b) one `h1`; (c) no video unless the direction says so, and if so with poster, reduced-motion stop, LCP under 2.5s on mobile; (d) ticker and proof slots render only confirmed content (empty state otherwise); (e) copy from `src/content/homeHero.ts`, no hex codes; (f) Lighthouse mobile 90+. Files: `src/components/home/HomeHero.tsx`, `src/content/homeHero.ts`. Supersedes HS-051.
- HS-058: (a) fixed header and full-screen menu overlay per the direction; (b) focus trap, Escape closes, focus returns, keyboard reachable; (c) links from `src/content/nav.ts`; (d) works at 375px. Blast radius: `SiteHeader.tsx`, `MobileMenu.tsx`, `NavLinks.tsx`, `Wordmark.tsx` (logo unchanged); `layout.tsx` only if required.
- HS-059: (a) button, label, card, section shell, hairline grid and footer built once in `src/components/ui` and `src/components/sections`, no parallel copies; (b) old v2 tokens and unused components removed; (c) footer keeps the giant wordmark and fixes the HS-050 behaviour. Blast radius: `globals.css`, `SiteFooter.tsx`; must run alone (nothing else touching them).
- HS-060 to HS-064: (a) every section uses only HS-059 primitives and v3 tokens; (b) no inline hex; (c) content unchanged and still from `src/content/*.ts`; (d) per-page axe at 1440 and 375, one `h1`; (e) loading, error, empty states kept.
- HS-065: (a) sponsor gives the go; (b) one or more Conventional Commits on branch `hs-025-design-v2`, no push unless told; (c) `npm run lint && typecheck && build` pass first; (d) tag or note naming the commit as the v2 restore point.

### Open items affected
- HS-054 (Open Graph image): now depends on HS-056 and the v3 tokens; hs-cdo rules after the direction is approved. Status stays Todo.
- HS-055 (Home contrast): now depends on HS-056 to HS-060. Fixing v2 tokens is wasted work; fold the check into HS-060 and verify with axe after the restyle.
- HS-052 (About replica, In Progress): stop at the current state; HS-063 restyles it.

### Gate re-plan against CLAUDE.md dates
- Gate 2 on 2026-12-18 now means: approval of `direction.md` and the first screen. The full design system and page designs are not complete by then; v3 pages are specified in the direction and built from it.
- Freeze 2026-12-24 to 2027-01-03: no deploys; local, branch and preview work is allowed. Aim to land HS-056 tokens and HS-065 by 2026-12-23.
- Build 2027-01-04 to 2027-02-05 (about 4.5 weeks, two and a half sprints): the 51 restyle points sit on top of the HS-034 to HS-047 IA work already in the plan. Restyle must be built into the page tickets, not done after them.
- Launch 2027-02-16: holds only if the first screen is approved by 2026-12-18, tokens and HS-059 land by about 2027-01-15, and pages are restyled as they are built. If approval slips past 2026-12-23, Gate 3 on 2027-02-09 is at risk and the sponsor chooses between cutting HS-063/064 polish or moving launch.
- Critical path: sponsor approves first screen (2026-12-18) -> HS-056 tokens -> HS-059 primitives and footer (blast radius, alone).
- Then: HS-057 hero and HS-058 header in parallel, then HS-060 to HS-064 page by page.
- Gate 3 (2027-02-09) needs all pages restyled and hs-qa green; code freeze 2027-02-10.
