# PRD: Hire Talent (HS-029)

Routes: `/hire-talent`, `/hire-talent/engagement-models`, `/hire-talent/skill-areas`, `/hire-talent/how-we-work`, `/hire-talent/request-talent`.
Depends on: A2 (written for enterprise hiring managers), A3 (three engagement models), A5, R9. Content request ids (C#) refer to `content-requests.md`.

## Audience and job to be done

| Who | Job to be done |
|---|---|
| Enterprise hiring manager (engineering, data, ERP, QA lead) with an open IT requisition | "Can this vendor fill my role with someone who can actually do it, fast, without creating risk for me?" |
| IT or procurement contact adding a vendor | "What models do they offer, where are they, who do I call? Can I forward this?" |

## The one action

**Request talent** → `/hire-talent/request-talent`. Every Hire Talent page ends with it; the header button repeats it.

## Problem with the current site

The only staffing page is `/services/talent-staffing`, the sixth of six consulting services. It sells "engineers screened by people who have done the job" but never names the engagement models, the skill areas, the process or a form built for a requisition. Prime vendors studied in the research spend 5 to 20 pages on this side; a hiring manager here finds one.

## Credibility without proof (how these pages earn belief with every proof slot empty)

1. **Specificity of process.** Name each step, who does it, and what the client receives at each step.
2. **Plain model definitions.** Who employs the person, who pays whom, what happens at conversion. Hiring managers trust a vendor that explains the mechanics.
3. **Honest scope.** Only the skill areas Horizon fills; say what it does not do (no executive search, no MSP programme management).
4. **A real office and a real person.** Address and phone from `company.ts` (gated) on every page's closing band.
Proof slots (years, client types, anonymised stories, metrics) are additive; each is a `Gated` block that disappears cleanly.

## Content model

| File | Shape | Notes |
|---|---|---|
| `src/content/hireTalent.ts` | Page copy for the five routes: `meta`, `h1`, `lead`, section headings, `closing` band, FAQ items | Seeds from `services.ts` `talent-staffing` entry, rewritten by hs-cmo |
| `src/content/engagementModels.ts` | `{ slug: EngagementType; name (max 30); oneLine (max 120); bestFor (max 160); howItWorks: string[] (3–5, each max 160); clientCarries: string[]; horizonCarries: string[]; typicalTimeline: Fact<string \| null>; terms: Fact<string \| null> }[]` | Exactly 3 entries (A3). `typicalTimeline` and `terms` gated on C9 |
| `src/content/skillAreas.ts` | `{ slug; name (max 40); summary (max 160); exampleRoles: string[] (3–8, each max 50); confirm?: string }[]` | Shared with Find Jobs |
| `src/content/process.ts` | `{ steps: { title (max 40); body (max 220); clientGets (max 120) }[] (4–6) ; confirm? }` | Gated on C6 as a whole |
| `src/content/proof.ts` | `{ yearsInBusiness: Fact<number\|null>; clientTypes: Gated & { items: string[] } ; stories: (Gated & Story)[] ; metrics: (Gated & { value; label; source })[] }` | Every item gated. `Story = { slug; clientType; situation (max 300); approach (max 400); result (max 300); metric: { value; label } }` |

### Draft skill areas (gated; sponsor confirms or edits, C3)

Derived from roles on the old site (`content-source.md` §6) and the 7–9 group taxonomy common in the research, worded fresh. Each ships only if confirmed.

| Slug | Name | Evidence today |
|---|---|---|
| `software-development` | Software development | Old site: Java/J2EE, .NET developer postings |
| `data-analytics` | Data, BI and analytics | Old site: OBIEE, SSRS, database developer postings |
| `erp-enterprise-platforms` | ERP and enterprise platforms | Old site: SAP MM/WM/PM, Pega PRPC postings |
| `cloud-infrastructure` | Cloud and infrastructure | Old site: infrastructure support page (generic) |
| `qa-testing` | Quality assurance and testing | AUG careers listed QA engineer (unconfirmed) |
| `project-business-analysis` | Project management and business analysis | AUG careers listed project manager (unconfirmed) |
| `ai-ml` | AI and machine learning | Positioning only; no placement evidence |
| `engineering-tools` | Engineering and test tooling | Old site: automotive test equipment tooling postings |

Rule: `/hire-talent/skill-areas` and the home skill band render only confirmed areas. With fewer than 3 confirmed, the skill-areas page is excluded from nav, footer and sitemap and returns 404, and the overview's skill section is hidden. The site stays coherent: engagement models and process carry the overview.

---

## Page 1: `/hire-talent` (overview)

Target length 450–650 words visible.

| # | Section | Job | Content slots (fields, lengths) | Gated / empty |
|---|---|---|---|---|
| 1 | Page header | State the offer | eyebrow "Hire talent"; h1 (max 70) in hiring-manager words; lead (max 220); primary "Request talent"; secondary "See engagement models" | — |
| 2 | Proof strip | Quick credibility | up to 3 items `{ value; label (max 40) }` from `proof.ts`: years in business, HQ city + India presence, skill areas count | Each item hidden until confirmed; strip hidden if 0 items. HQ city item uses `company.headquartersCity` (confirmed text in copy today) only once address confirmed |
| 3 | Three ways to hire | Name the models | 3 cards from `engagementModels.ts`: name, oneLine, bestFor, link to anchor on models page | — |
| 4 | Skill areas | Show fit | grid of confirmed areas: name, summary, 3 example roles; link "All skill areas" | Hidden if < 3 confirmed |
| 5 | How it works (summary) | Lower perceived risk | 4 steps: title + one line; link "How we work" | If C6 unconfirmed, renders the generic 4-step version written to be true of any honest vendor (brief → shortlist → interviews → start), each line free of claims about speed or volume |
| 6 | What we do not do | Honest scope | 2–4 bullets, each max 100 ("We do not run MSP programmes", "We do not do executive search") | hs-cmo confirms the list with the sponsor; ships with at least 2 |
| 7 | Client types | Show who we serve | list of up to 6 client descriptors ("Automotive suppliers in Michigan") | Hidden until C8 |
| 8 | Story | One proof | one anonymised story card from `proof.stories` | Hidden until C16 |
| 9 | Industries | | list | Hidden until C11; L2 page |
| 10 | FAQ | Remove objections | 4–6 buyer questions (how fast can you send candidates; how are candidates screened; can I convert a contractor; what if the person does not work out; do you work with our current vendors / VMS) | Each answer that states a term or timeline is gated on C9; must keep ≥ 3 visible |
| 11 | Closing band | Act | heading (max 50), one line (max 120), "Request talent" button, phone and email from `company.ts` | Phone/email hidden until confirmed; button always |

## Page 2: `/hire-talent/engagement-models`

| # | Section | Content slots | Gated / empty |
|---|---|---|---|
| 1 | Header | h1 (max 60), lead (max 200) | — |
| 2 | Comparison table | Rows: Who employs the person · Who runs payroll · Typical length · Path to permanent · Best for. Columns: the 3 models. Cells max 80 chars. Must be a real `<table>` with header cells, horizontally scroll-free at 375px (stack to cards below 640px) | "Typical length" row hidden until C9; "Who employs" cell for contract gated on C10 (A5: no W-2 / C2C language) and reads "Horizon or its partner" is **not** allowed as a guess: the row hides until confirmed |
| 3 | One section per model (`id` = slug) | name (h2), oneLine, bestFor, howItWorks list, clientCarries / horizonCarries two-column list, typicalTimeline, terms | Timeline and terms gated on C9 |
| 4 | Choosing a model | 3 short scenarios (max 160 each): "You need someone in two weeks for a six-month rollout" → contract, etc. | — |
| 5 | FAQ | 3–5: conversion, replacement, notice | Gated per answer on C9 |
| 6 | Closing band | as overview | |

Anchors `#contract`, `#contract-to-hire`, `#direct-hire` are stable: Home, Find Jobs FAQ and legacy redirects link to them.

## Page 3: `/hire-talent/skill-areas`

Exists only with ≥ 3 confirmed areas (see rule above).
Sections: header (h1 max 60, lead max 200); one block per area (`id` = slug): h2 name, summary, example roles list, link "See open {name} roles" → `/jobs?skill={slug}` shown only if ≥ 1 open job in that area; a line "Need a role not listed here? Tell us what you need" → request form; closing band.

## Page 4: `/hire-talent/how-we-work`

| # | Section | Content slots | Gated / empty |
|---|---|---|---|
| 1 | Header | h1 (max 60), lead (max 200) | — |
| 2 | Steps | `process.steps` via `ProcessSteps`: title, body, "What you get" line | Detailed version gated on C6; generic version otherwise (see overview row 5) |
| 3 | How we screen | list of checks (max 6, each max 120): technical interview by someone who has done the role, reference checks, employment history, etc. | Each check gated on C6. Old site claimed degree verification and background checks; **none ships unless confirmed current** |
| 4 | What you can expect from us | 3–4 service commitments (named recruiter, a reply within {time}, candidate submitted only with consent) | Each gated on C2 / C6 |
| 5 | Compliance basics | EEO commitment sentence + link to `/eeo` | E-Verify line hidden (A6, C12) |
| 6 | FAQ | moved from `services.ts` talent-staffing FAQ, rewritten | |
| 7 | Closing band | | |

## Page 5: `/hire-talent/request-talent`

`noindex` is **not** set (it is a landing page for "IT staffing request" searches). One screen; the form is the page.

Sections: header (h1 max 50, lead max 160 with reply promise gated on C2); form; side panel "What happens next" (3 steps, max 100 each, gated on C2 for any timeframe); phone and email (gated); a line for job seekers "Looking for a job? Find jobs" so candidates do not use this form.

**Form fields** (server action `src/app/actions/request-talent.ts`; schema in `src/lib/forms/schemas.ts`; new limits in `limits.ts`):

| Field | Type | Required | Validation / options |
|---|---|---|---|
| Name | text | yes | 1–100 |
| Work email | email | yes | existing email rule. No free-mail blocking at L1 (small businesses use them) |
| Phone | tel | no | 7–40, phone characters |
| Company | text | yes | 1–150 |
| Your role | text | no | max 100 |
| Role(s) to fill | text | yes | 2–150, e.g. "Two SAP MM analysts" |
| Engagement type | select | yes | Contract · Contract-to-hire · Direct hire · Not sure yet |
| Number of people | number | no | integer 1–99 |
| Work location | text | yes | 2–100 ("Detroit, MI", "Remote, U.S."); helper text |
| Work arrangement | radio | no | Onsite · Hybrid · Remote |
| Start | select | yes | As soon as possible · Within 30 days · 1 to 3 months · Planning ahead |
| Details | textarea | no | max 3,000; helper text prompts what to include (key skills, duration, rate or salary range if known, interview process) |
| Honeypot + elapsed | hidden | — | existing spam rules |

Not collected at L1: job description upload (storage and privacy unresolved), budget or bill rate, VMS name. Consent sentence links to `/privacy`.
Query prefill: `?type=contract|contract-to-hire|direct-hire` preselects Engagement type (used by model-page CTAs).

**States:** idle · submitting · invalid (error summary, values kept) · success (heading "Request received", one line on next step with reply time gated on C2, link to `/hire-talent/how-we-work`; focus to heading) · delivery error (retry + phone/email once confirmed) · not configured (existing pattern) · spam (generic error).

Delivery goes through `deliverSubmission("request-talent", data)`; routing address is a content request (C2), not code.

## Acceptance criteria (QA checklist)

- [ ] All five pages: one h1, logical headings, metadata (title ≤ 60, description ≤ 160), canonical, axe clean, 375px no horizontal scroll, Lighthouse mobile ≥ 90.
- [ ] Every page ends with a "Request talent" action reaching `/hire-talent/request-talent`.
- [ ] With every `proof.ts` item gated: no proof strip, no client types, no story, no empty headings or empty containers in the DOM.
- [ ] With < 3 confirmed skill areas: `/hire-talent/skill-areas` returns 404, is absent from nav, footer, sitemap; overview skill section absent. With 3: page renders 3 blocks.
- [ ] Skill area "See open roles" link appears only when that area has ≥ 1 open job and lands on a filtered `/jobs` with ≥ 1 result.
- [ ] Engagement models table is a semantic table on desktop and readable as stacked cards at 375px; gated rows absent, not blank.
- [ ] No text anywhere in Hire Talent mentions visas, H-1B, W-2, 1099, corp-to-corp or E-Verify (grep test over rendered HTML).
- [ ] Anchors `#contract`, `#contract-to-hire`, `#direct-hire` exist and are targets of the home and overview links.
- [ ] Request form: each required field empty → error summary; `type` prefill works; number field rejects 0 and 100; details over 3,000 rejected; success only on delivered; honeypot and 3-second rule block.
- [ ] Request form works without JavaScript (server action with progressive enhancement).
- [ ] Legacy `?page_id=55` → `/hire-talent/how-we-work`, `?page_id=87` → `/hire-talent/engagement-models`, `?page_id=57` → `/hire-talent`, `/services/talent-staffing` → `/hire-talent`, each a single 308.

## Edge cases

- Sponsor confirms a skill area with 0 jobs: area shows, no jobs link.
- Sponsor confirms that Horizon offers only contract and direct hire: remove the entry from `engagementModels.ts`; table and cards render 2 columns; the anchor for the removed model redirects to the page top (no 404 on a fragment, nothing to do).
- A hiring manager selects "Not sure yet": routing unchanged; success copy suggests the models page.

## Out of scope (launch)

Industries page and per-industry content (L2, C11); case-study library (L2, C16); per-skill pages (L3); client portal, timesheet approval, invoices; MSP / VMS / RPO / SOW offers (A3); rate cards; salary guide; JD upload; a booking calendar.

## Risks

1. **Thin proof makes the side read generic.** Mitigation: specificity in process and model mechanics; "what we do not do". Real fix: C8 and C16 within 30 days of launch.
2. **The process page promises what the firm does not do.** Mitigation: every screening check and commitment is gated on C6; hs-cmo writes nothing that is not confirmed.
3. **Employer and candidate traffic cross.** Candidates will submit the request form. Mitigation: candidate line at the top of the form and the contact topic selector.

## Open questions

- Does Horizon work through client VMS / MSP programmes as a supplier? If yes, it is an FAQ answer, not a page (C9).
- Is there a replacement or guarantee term for direct hire (C9)?
- Should the request form go to one inbox or route by engagement type (C2)?
