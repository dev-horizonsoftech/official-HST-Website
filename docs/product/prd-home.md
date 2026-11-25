# PRD: Home (HS-029)

Route: `/`. Content: `src/content/home.ts` (rewritten). Depends on: A1–A6, R9. C# ids refer to `content-requests.md`.

## Audience and job to be done

| Who | Job to be done (first 10 seconds) |
|---|---|
| Hiring manager / IT buyer | "Is this an IT staffing vendor that can fill my kind of role in the U.S.?" |
| Job seeker | "Do they have IT roles for me, and where do I go?" |
| Consultant on assignment | "Where do I reach someone?" (footer only) |

## The one action

Two doors, equal weight in the hero: **Request talent** (employer, primary styling) and **Find jobs** (job seeker, secondary styling). Every later section serves one door and ends with that door's action.

## Problem with the current page

The current Home (`src/app/page.tsx`, `src/content/home.ts`) sells AI consulting ("Find where AI pays off") with "Book a call". Staffing appears as one of three jobs. A hiring manager or a job seeker cannot tell from the first screen that Horizon places IT professionals in U.S. roles.

## Sections in order

Target 450–600 visible words (the research range for vendor home pages is 375–1,000).

| # | Section | Job | Content slots (fields, lengths) | Gated / empty behaviour | Acceptance |
|---|---|---|---|---|---|
| 1 | Hero | Say what Horizon is and split traffic | eyebrow (max 40, e.g. "IT staffing and consulting · Troy, Michigan"; city gated on C4); h1 (max 70) naming the business plainly; lead (max 200) naming both audiences; button 1 "Request talent" → `/hire-talent/request-talent`; button 2 "Find jobs" → `/jobs` | City falls back to "United States" wording if C4 unconfirmed | h1 is the only h1; both buttons visible at 375×667 without scroll |
| 2 | Two doors | Give each audience three clear next steps | Two panels side by side (stacked on mobile). Employer panel: heading (max 40), one line (max 120), 3 links (Engagement models, Skill areas, How we work). Job-seeker panel: heading, one line, 3 links (Search jobs, Submit your resume, Job seeker FAQ) | "Skill areas" link swaps to "Request talent" if the skill-areas page is not live (< 3 confirmed). "Search jobs" stays as is with an empty board; `/jobs` handles the empty state | Panels equal height and weight; keyboard order employer → job seeker |
| 3 | Latest roles | Show the board is live | Up to 3 job cards (same card as `/jobs`), link "See all N roles" | **Rendered only when `openJobs().length >= 3`.** Otherwise absent (no empty state on Home) | With 2 jobs: section absent from DOM; with 3: renders 3 |
| 4 | Engagement models | Name the mechanics | 3 cards from `engagementModels.ts` (name, oneLine), each linking to its anchor | — | Links resolve to `/hire-talent/engagement-models#{slug}` |
| 5 | Skill areas | Show fit for both audiences | Confirmed areas as a compact list or chips: name + 3 example roles; link "Hire for this" (request form) | Hidden if < 3 confirmed (C3) | Section absent, not empty, when hidden |
| 6 | How it works | Lower risk | 4 steps from `process.ts` (title + one line) | Generic version if C6 unconfirmed (see `prd-hire-talent.md`) | — |
| 7 | Proof band | Credibility | Up to 3 `{ value; label }` (years in business, client types, one metric) **or** one anonymised story card | Every item gated (C8, C16). Hidden entirely when 0 items. Never placeholder text | With all gated: no band, no heading |
| 8 | For job seekers | Speak to candidates in their terms | heading (max 50); 3 short points (max 100 each): no fee to candidates; a person reads your resume (gated C2); we explain the role and client type before submitting you (gated C6); button "Submit your resume" | Each gated point hidden; section ships with ≥ 1 point ("no fee" is a fact the sponsor must still confirm, C6; if all three are gated the section shows heading, one sentence and the button) | — |
| 9 | Solutions teaser | Signal project capability without diluting the vendor identity | one line (max 140) + link "Solutions" | — | Visually secondary; below the fold |
| 10 | Company facts band | Real firm, real place | HQ address, phone, India presence, founding year | Each fact gated (C4); band hidden if none confirmed | — |
| 11 | Closing CTA | Repeat both doors | heading (max 50) + "Request talent" + "Find jobs" | — | — |

Removed from the current Home: problem essay ("Most AI projects do not fail on the model"), "Three jobs, one team", six-service grid, "four commitments" block (the commitments move to How we work, gated).

## Required content (`src/content/home.ts`)

```ts
home = {
  meta: PageMeta,                 // title ≤ 60, description ≤ 160, path "/"
  hero: { eyebrow: RichText; h1: string; lead: RichText; employerCta: Link; seekerCta: Link },
  doors: { employer: Door; seeker: Door },        // Door = { heading; body; links: Link[3] }
  latestRoles: { heading; allLabel; minJobs: 3 },
  models: { heading; intro? },                    // cards from engagementModels.ts
  skills: { heading; intro? },                    // items from skillAreas.ts (confirmed only)
  process: { heading; link: Link },               // steps from process.ts
  proof: { heading },                             // items from proof.ts
  seekers: { heading; points: (Gated & { text: RichText })[]; cta: Link },
  solutions: { body; link: Link },
  facts: { heading },                             // from company.ts
  close: { heading; employerCta: Link; seekerCta: Link },
}
```

## States

Static page; no loading state. If `getJobs()` ever becomes async (feed), section 3 renders inside Suspense with a 3-card skeleton and is omitted on error (Home never shows a job error).

## Acceptance criteria (QA checklist)

- [ ] First viewport at 375×667 and 1440×900 shows h1, lead and both door buttons.
- [ ] With `jobs = []`, zero confirmed skill areas and zero confirmed proof, the page renders sections 1, 2, 4, 6, 8, 9, 11 only, with no empty headings or containers; reads complete.
- [ ] With 3 open fixture jobs, section 3 renders 3 cards and "See all 3 roles".
- [ ] No string on the page contains "Book a call", "AI-first", a visa term, W-2, C2C, E-Verify, a client name or a number that is not from a confirmed `Fact`.
- [ ] `Organization` JSON-LD carries only confirmed facts (name always; address, phone, foundingDate only once confirmed).
- [ ] Lighthouse mobile ≥ 90, LCP < 2.5 s, axe clean, keyboard order follows visual order.

## Edge cases

- Exactly 3 open jobs, one closes: section disappears on next build; no layout shift elsewhere.
- One door's content much longer than the other's: panels keep equal height; copy limits prevent it.

## Out of scope

Job search widget on Home (returns only when ≥ 10 open jobs, L2 decision); logo wall; testimonials; video hero; insights feed; scam alert bar.

## Risks

1. Two equal doors can read as "agency for everyone". Mitigation: h1 is employer-led ("We place IT professionals in U.S. roles…" register), doors below.
2. Without proof, Home relies on clarity alone. Mitigation: get C8 and C4 before Gate 3.
3. hs-cdo's v2 design study (HS-026) was built for a consultancy hero; the two-door hero changes its brief.

## Open questions

- Is "We Build on Trust" retained anywhere? PM call: no on Home; hs-cmo may use it once on About.
