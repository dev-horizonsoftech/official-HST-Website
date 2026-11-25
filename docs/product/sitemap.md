# Sitemap v2: prime-vendor IA (HS-029)

Owner: hs-pm. Written 2026-11-24 after the sponsor's repositioning ("vendor company focused on U.S. consulting jobs ... prime-vendor identity rather than a consultancy feel"). Supersedes the page list in `docs/positioning.md` and the launch-page list in the hs-pm brief. Inputs: `docs/research/vendors-a.md`, `docs/research/vendors-b.md` and `vendors-c.md` (read at the end of drafting; it confirms the plan. Changes it caused: a free-text prompt on the request form, and voluntary self-identification in the apply flow logged as a counsel question under C5. Its finding that industry pages are universal does not move Industries to L1, because none is confirmed), `docs/content-source.md`, the code under `src/app/` and `src/content/`.

## Accepted assumptions (sponsor, 2026-11-24; each reversible)

| # | Assumption | What it changes if reversed |
|---|---|---|
| A1 | Job search and job detail read from a typed file (`src/content/jobs.ts`), empty until the sponsor supplies real roles. No fake, sample or "example" jobs, ever, in any environment that is publicly reachable. | If an ATS feed is chosen later, only the loader behind `getJobs()` changes; routes and model stay |
| A2 | The client side is written for enterprise hiring managers (and the IT and procurement people beside them), not for CIOs buying strategy | Hire Talent copy register |
| A3 | Engagement models: contract, contract-to-hire, direct hire. Nothing else (no SOW, MSP, RPO, executive search) | One content array in `engagementModels.ts` |
| A4 | AI and software consulting stay, as a secondary "Solutions" section | One nav item and one page |
| A5 | No visa, H-1B, W-2 or corp-to-corp language anywhere until confirmed | Gated slots on job detail, apply form and FAQ |
| A6 | An EEO statement appears (footer, every job, EEO page). E-Verify does not appear until confirmed | One gated line in `compliance.ts` |
| R9 | Standing rule 9: no invented numbers, clients, awards, rankings or testimonials | Every proof slot is gated and every page reads complete without it |

## PM decisions taken in this document

1. **Hire Talent comes before Find Jobs in the nav.** Employers pay the bills, and the job board is empty at launch. Leading the header with an empty board is the most damaging first impression available to us. Home still gives both doors equal weight in the hero.
2. **The home page does not lead with a job search box.** The "latest roles" band appears only when `openJobs().length >= 3`; a search widget on Home is an L2 decision once 10 or more roles are open. Below 3, the job-seeker door points to search (which handles the empty state) and resume submission. (Research: a search hero only works with current jobs; one giant shows years-old postings and loses trust.)
3. **Solutions is one page at launch**, with four short sections. The six `/services/*` detail pages are retired. Two AI pages merge into one section; Talent & Staffing becomes the whole Hire Talent area.
4. **Industries is not a launch page.** No industry history is confirmed (`content-source.md` §8). It is a gated section on the Hire Talent overview and an L2 page.
5. **Consultants on assignment get a routed contact topic at launch, a hub at L2.** Every fact a consultant hub needs (timesheet system, pay dates, benefits) is unconfirmed.
6. **`/careers` is retired.** Consultant roles live in Find Jobs. Working at Horizon (internal roles) is L3; until then an internal role, if any, is posted in `jobs.ts` like any other.
7. **Fraud alert ships at L1.** It costs one page, it protects candidates, and every U.S. firm in the research has one.
8. **The primary CTA changes from "Book a call" to "Request talent".** Job seekers get "Find jobs" / "Submit your resume". Solutions keeps a "Talk to us about a project" action that lands on Contact with the topic preset.

## Primary navigation

| Order | Label | Href | Children (dropdown on desktop, accordion in the mobile menu) |
|---|---|---|---|
| 1 | Hire Talent | `/hire-talent` | Overview · Engagement models · Skill areas · How we work · Request talent |
| 2 | Find Jobs | `/jobs` | Search jobs · Submit your resume · Job seeker FAQ · Recruitment fraud alert |
| 3 | Solutions | `/solutions` | none |
| 4 | Company | `/about` | About · Contact |

- Labels are verbs for the two doors and nouns for the rest. Four items, so the header fits at 1024px without a "more" menu.
- The current rule "no services dropdown" (`src/content/nav.ts`) is replaced: two dropdowns (Hire Talent, Find Jobs) are needed because each door has five destinations. Dropdowns are disclosure buttons, keyboard and screen-reader operable; the top label is also a link to the overview.
- **Header actions (right side):** one text link "Contact" (`/contact`) and one primary button **"Request talent"** (`/hire-talent/request-talent`). On mobile the button stays visible beside the menu toggle; "Contact" moves into the menu.
- A dismissible **fraud notice bar** is not in the header. The fraud notice sits on `/jobs`, every job page and the apply page instead (decision: a site-wide bar would greet every employer with a warning).

## Footer structure

| Column | Links |
|---|---|
| Hire Talent | Overview · Engagement models · Skill areas · How we work · Request talent |
| Find Jobs | Search jobs · Submit your resume · Job seeker FAQ · Recruitment fraud alert |
| Company | About · Solutions · Contact · Consultants on assignment (`/contact?topic=consultant`) |
| Contact block | Company name, HQ address, phone, email, each from `company.ts` and each hidden until confirmed. LinkedIn only when its URL is confirmed |

Legal bar, one row: Privacy Policy · Terms of Use · EEO and Accommodation · Accessibility · Recruitment Fraud · © year legal name (legal name gated, falls back to "Horizon Softech").
EEO one-liner above the legal bar on every page (text from `src/content/compliance.ts`, see `prd-compliance.md`).

## Site tree

Tier: **L1** build now (launch), **L2** build next (first 60 days after launch or when its gated facts arrive), **L3** later or only if evidence appears. Audience: E = employer, J = job seeker, C = consultant on assignment, All.

### Home

| URL | Audience | Purpose | Tier | PRD |
|---|---|---|---|---|
| `/` | All (E and J doors) | Say what Horizon is in one line and send employers to Request talent and job seekers to Find jobs | L1 | `prd-home.md` |

### Hire Talent

| URL | Audience | Purpose | Tier | PRD |
|---|---|---|---|---|
| `/hire-talent` | E | Make a hiring manager believe Horizon can fill a U.S. IT role and explain how in three minutes | L1 | `prd-hire-talent.md` |
| `/hire-talent/engagement-models` | E | Explain contract, contract-to-hire and direct hire, who carries what, and how to choose | L1 | `prd-hire-talent.md` |
| `/hire-talent/skill-areas` | E (and J via links) | List only the skill areas Horizon actually fills, with typical roles; each links to filtered jobs | L1 (renders only confirmed areas) | `prd-hire-talent.md` |
| `/hire-talent/how-we-work` | E | Step-by-step from request to start, including how candidates are screened | L1 | `prd-hire-talent.md` |
| `/hire-talent/request-talent` | E | The employer conversion: one-screen request form | L1 | `prd-hire-talent.md` |
| `/hire-talent/industries` | E | Industries served, with sub-sectors and roles | L2 (needs confirmed industry history) | — |
| `/hire-talent/case-studies` and `/[slug]` | E | Anonymised Situation / Approach / Result stories, one metric each | L2 (needs confirmed stories) | — |
| `/hire-talent/skill-areas/[slug]` | E, J | One page per skill area with roles, live jobs, a named recruiter | L3 (only with 5+ jobs per area) | — |

### Find Jobs

| URL | Audience | Purpose | Tier | PRD |
|---|---|---|---|---|
| `/jobs` | J | Search and filter open roles; when none are open, route to resume submission | L1 | `prd-jobs.md` |
| `/jobs/[jobKey]` | J | One role in full; apply | L1 | `prd-jobs.md` |
| `/jobs/[jobKey]/apply` | J | One-screen application for that role (noindex) | L1 | `prd-jobs.md` |
| `/jobs/submit-resume` | J | General resume submission when no posted role fits | L1 | `prd-jobs.md` |
| `/jobs/faq` | J | Plain answers: cost to candidates, what happens after applying, contract basics, privacy | L1 | `prd-jobs.md` |
| `/fraud-alert` | J, All | How Horizon recruits, what it never asks for, how to verify and report | L1 | `prd-compliance.md` |
| Job alerts (email) | J | Subscribe to new roles by skill area | L2 (needs mail delivery and consent handling) | — |
| `/jobs/skill/[slug]` landing pages | J | SEO landing per skill | L3 | — |

### Solutions

| URL | Audience | Purpose | Tier | PRD |
|---|---|---|---|---|
| `/solutions` | E (IT leaders) | Show that Horizon also delivers project work (AI, data, cloud, software) beyond placing people | L1 | `prd-solutions.md` |
| `/solutions/[slug]` | E | Detail per solution | L2 (only for offerings the sponsor confirms are sold today) | — |

### Company

| URL | Audience | Purpose | Tier | PRD |
|---|---|---|---|---|
| `/about` | All | Who Horizon is, where it is, how long, how it behaves | L1 | `prd-company.md` |
| `/contact` | All | One form with a topic selector that routes employers, job seekers, consultants, verification and supplier requests; office details | L1 | `prd-company.md` |
| `/consultants` | C | Consultant-on-assignment hub: timesheets, pay, benefits, who to call | L2 (needs ops facts) | — |
| `/working-at-horizon` | J (internal) | Internal careers, distinct from client roles | L3 | — |
| `/insights` | E, J | Articles and market notes | L3 | — |

### Legal and compliance

| URL | Audience | Purpose | Tier | PRD |
|---|---|---|---|---|
| `/privacy` | All | Privacy policy with a section for applicants and consultants (incl. California applicant notice) | L1 (rewrite of existing) | `prd-compliance.md` |
| `/terms` | All | Terms of use | L1 (light update of existing) | `prd-compliance.md` |
| `/eeo` | All | EEO statement, reasonable-accommodation route, required notices links | L1 | `prd-compliance.md` |
| `/accessibility` | All | Accessibility statement and feedback route | L1 | `prd-compliance.md` |
| Cookie consent | All | Only if non-essential cookies or analytics are added; none at launch | L2 | `prd-compliance.md` |

**L1 total: 17 routes** (`/`, 5 Hire Talent, 5 Find Jobs incl. dynamic, `/fraud-alert`, `/solutions`, `/about`, `/contact`, 4 legal) plus 404 and error pages.

## Fate of existing routes

Redirects are permanent (308) in `next.config.ts`. No chains: every legacy WordPress `?page_id=` goes straight to its final v2 destination.

| Existing route | Fate | Destination | Note |
|---|---|---|---|
| `/` | Keep, rebuild | `/` | New content per `prd-home.md` |
| `/services` | Rename with redirect | `/solutions` | |
| `/services/ai-strategy-consulting` | Merge, redirect | `/solutions#ai` | Two AI pages become one section |
| `/services/ai-application-development` | Merge, redirect | `/solutions#ai` | |
| `/services/data-engineering-analytics` | Merge, redirect | `/solutions#data` | |
| `/services/cloud-application-modernization` | Merge, redirect | `/solutions#cloud` | |
| `/services/custom-software-development` | Merge, redirect | `/solutions#software` | |
| `/services/talent-staffing` | Rename with redirect | `/hire-talent` | Its content seeds Hire Talent; its FAQ moves to How we work |
| `/services/[any other slug]` | Drop | 404 | Unchanged behaviour |
| `/about` | Keep, rewrite | `/about` | Vendor framing |
| `/careers` | Drop with redirect | `/jobs` | Empty-state and general-application logic move to `/jobs` and `/jobs/submit-resume` |
| `/careers#apply` | (same redirect; fragment is client-side) | `/jobs` | Acceptable; `/jobs` empty state links to submit-resume |
| `/contact` | Keep, extend | `/contact` | Adds topic selector and office block |
| `/privacy` | Keep, rewrite | `/privacy` | Adds applicant section |
| `/terms` | Keep, light update | `/terms` | |
| `sitemap.xml`, `robots.txt` | Keep | | Sitemap adds open jobs (`status: "open"`) and drops retired routes; `/jobs/*/apply` disallowed in robots and noindex |

Code impact: `src/app/services/` and `src/app/careers/` are deleted after the redirects ship in the same PR (HS-033). `src/content/services.ts` becomes the source for `src/content/solutions.ts` and `src/content/hireTalent.ts`, then is deleted; `src/content/careers.ts` splits into `jobs.ts` (data) and `jobSeekers.ts` (copy).

### Legacy WordPress `?page_id=` redirects (replace `legacyPageRedirects`)

| page_id | Old title | v2 destination |
|---|---|---|
| 53 | Overview | `/about` |
| 55 | Mission (the recruiting process) | `/hire-talent/how-we-work` |
| 57 | Why Horizon | `/hire-talent` |
| 87 | Staffing Related Info | `/hire-talent/engagement-models` |
| 90 | IT Projects | `/solutions` |
| 92 | Client Applications | `/solutions#software` |
| 95 | Portals | `/solutions#software` |
| 97 | Web apps | `/solutions#software` |
| 101 | Mobile applications | `/solutions#software` |
| 99 | Reporting tools | `/solutions#data` |
| 66 | Big Data | `/solutions#data` |
| 103 | Cloud Technologies | `/solutions#cloud` |
| 112 | Infrastructure support | `/solutions#cloud` |
| 114 | Maintains Projects | `/solutions#cloud` |
| 353 | Application Support | `/solutions#cloud` |
| 69 | Clients/Partners | `/about` |
| 72 | Culture & Values | `/about` |
| 74 | Benefits | `/jobs/faq` |
| 76 | Open Jobs | `/jobs` |
| 626 | Contact us | `/contact` |
| any other id, `?cat=`, `?p=` | | `/` (unchanged: `/` ignores the query) |

`/?s=`, `/feed`, `/wp-admin`, `/wp-login.php`: 404 (unchanged from HS-019; no redirect).

## Page count against the research

The firms studied run 25 to several hundred pages. Horizon launches with 17 routes because that is what it can fill honestly. Depth comes from L2 pages that each unlock when one content request is answered (`content-requests.md`), not from templates waiting for content.
