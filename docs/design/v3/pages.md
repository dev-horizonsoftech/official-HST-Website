# v3 on every page

hs-cdo, 2026-12-18. Sponsor, verbatim: "I want to review the rpa technology.com site and its pages for inspiration. Use that content to inform our HST website, ensuring all pages align with the landing page. Apply the same color scheme and components across every page. Assign this task to the team and begin work."

Every public route uses Home's v3 system, as specified in `direction.md` §§4 to 9 and 7a/7b:
- night, day and mist surfaces, with grain over the content and the hairlines;
- `NightHeader`, the footer and the night menu;
- the hatch section labels and the `BlockHead`;
- the door buttons, rows, cells, FAQ split and close band.

**No new tokens.** The reference site still to be confirmed may inform content and structure later. It does not change this system.

## 1. Shared pieces: batch 0, which lands first (one engineer, in this order)

1. **`NightHeader` on every public route.** Widen `NIGHT_HEADER_PATHS` in `HeaderSwitch.tsx` to every route except `/system/*`. This does not touch `layout.tsx` or `SiteHeader.tsx`. Retiring the old header is a later blast-radius ticket.
2. **`PageHero` (NEW, beside the Home blocks in `src/components/home/night/`).**
   - Night, grain and hairlines. **No video**: Home alone carries the reference video, for the licence and for LCP.
   - Height 560 at 1024 and up, 480 at 768, auto with a 420 minimum on phone.
   - Bottom left at x = 40 (20 on phone), bottom 64:
     - `SectionLabel`;
     - h1 at 72/76, weight 400, tracking -0.03em (40/44 on phone);
     - lead 16/27.2 weight 300, max 500, 20 below;
     - optional doors, 37 below.
   - Optional right-column index at x = 50%, top 170: up to four sibling links at 24/30 Manrope 400, with the draw underline.
   - Phone order: h1, lead, doors, index.
   - The hero meets the next block at a hard edge.
3. **Props instead of Home-bound content.** These blocks take their content as props, and Home passes what it uses today, so Home shows no visual change:
   - `SeekerRows` becomes `RowList`: rows of index, kind, title, description and href, with an optional picture.
   - `DoorsBlock`'s cells become `Cells`, in 2, 3 or 4 columns, with an optional illustration.
   - `FaqSplit`, `CloseBand`, `ModelsSplit` and `ProcessTabs`.
   - The statement head of `DoorsBlock` is split out as `Statement`.
4. **`Prose` (NEW).**
   - Day section. Column 1 holds a sticky contents list in `--font-label` 13 at weight 300. The body sits at x = 390, 660 wide.
   - h2 at 32/38, h3 at 20/26, body 16/27.2 weight 300 in `--color-on-day`, lists with the hatch mark as the bullet.
   - Under the h1, a mono "Last updated" line.
5. **`FormSplit` (NEW) and v3 fields in `FormParts` and `FormField`.**
   - Left: `BlockHead`. Right, in columns 3 to 4: the form. Logic, schema and actions are unchanged.
   - Fields: square, 48 high, a 1px `--color-day-line` underline (`--color-night-line` on night), and the label in `--font-label` 13 at weight 300 above the field.
   - Focus: the underline goes 2px `--color-on-day`. Errors: the message in `--font-label` 13 below the field.
   - Submit: the door button.
6. **`FactRail` (NEW).** A sticky column 1 of fact rows (label in mono, value at 16/24), for the job detail page.
7. **`CompareTable` (NEW).** Day section on the 4-column grid: row label in column 1, one model per column, hairlines between them.

## 2. Routes

| Route | Page hero | Blocks, in order (content source) |
|---|---|---|
| /hire-talent | `hireTalentOverview` eyebrow and lead; doors (`cta`, `secondary`); index of its 4 children | `ModelsSplit` (`.models`, `engagementModels`), `Cells` 4 (`.skills`, `skillAreas`; only above `MIN_CONFIRMED_SKILL_AREAS`), `ProcessTabs` (`.howItWorks`, `process.generic`), `RowList` (`.notDo`), `FaqSplit` (`.faq`), `CloseBand` (`.close`) |
| /hire-talent/engagement-models | `engagementModelsPage` | `Cells` 3 (`.model`, `engagementModels`), `CompareTable` (`.comparison`), `RowList` (`.choosing`), `FaqSplit` (`.faq`), `CloseBand` |
| /hire-talent/how-we-work | `howWeWork` | `ProcessTabs` (`process.detailed`, `.steps`), `Cells` (`.screening`), `RowList` (`.commitments`), `Prose` (`.compliance`), `FaqSplit` (`.faq`), `CloseBand` |
| /hire-talent/skill-areas | `skillAreasPage` | `Cells` 4 (`skillAreas`, gated), `RowList` (`.notListed`, the jobs link), `CloseBand` |
| /hire-talent/request-talent | `requestTalentPage`, no doors | `FormSplit` (`hireTalent.requestTalentForm`, `.form`), `RowList` (`.next`), `Cells` 2 (`.direct`, `.jobSeekers`) |
| /jobs | `jobSeekers.list`; doors: Submit resume, Job alerts | Filter bar in the `ProcessTabs` segment style (`jobBoardUi`), `RowList` of roles (`jobs`, with the empty state from `jobBoardUi`), `CloseBand` (`.resume` prompt) |
| /jobs/[key] | Job title; mono facts line (`jobTerms`) | `FactRail` beside `Prose` (`.detail`), `CloseBand` (apply, `jobNotices`) |
| /jobs/[key]/apply | `.apply` | `FormSplit` (`forms.candidateForm`) |
| /jobs/faq | `.faq` | `FaqSplit` (`.faq`), `CloseBand` |
| /jobs/submit-resume | `.resume` | `FormSplit` (`forms.candidateForm`), `RowList` (what happens next) |
| /fraud-alert | `fraud` eyebrow and lead | `RowList` (`.signs`), `Cells` 2 (`.never`, `.mayAsk`), `RowList` (`.check`), `CloseBand` (`.report`, `.contact`) |
| /contact | `contact` eyebrow, lead, `replyLine` | `Cells` (`.shortcuts`), `FormSplit` (`.form`), `RowList` (`.offices`, confirmed gate) |
| /about | `about.hero` | `Statement` (`.lead`), `RowList` (`.story`), `Cells` (`.principles`), `FactRail`-style rows (`.facts`; `.stats` only through the confirmed gate), `CloseBand` (`hireTalentClose`) |
| /solutions | `solutions` eyebrow and lead; index from `.jumpLabel` | `RowList` (`.items`: name, problem, what we do; gated), `ProcessTabs` (`.howProjectsRun`), `Cells` 2 (`.staffOrProject`), `CloseBand` (`.close`) |
| /privacy, /terms | `legal.ts` titles | `Prose` (`privacy`, `terms`) |
| /accessibility | `accessibilityPage` | `Prose` (`.sections`), `RowList` (`.report`) |
| /eeo | `eeoPage` | `Prose` (`.commitment`, `.accommodation`, `.notices`) |

**Rhythm:** after the night hero, blocks alternate day and night as on Home, and day may repeat. Forms and `Prose` sit on day. The close band and footer are night.

## 3. Build batches

Batch 0 must merge before the others start. After that, batches 1 to 4 run in parallel and touch no shared files; each changes only its own `src/app/**/page.tsx` files.

| Batch | Routes |
|---|---|
| 1, Hire Talent | /hire-talent, /engagement-models, /how-we-work, /skill-areas |
| 2, Jobs | /jobs, /jobs/[key], /jobs/faq, /fraud-alert |
| 3, Forms | /contact, /hire-talent/request-talent, /jobs/[key]/apply, /jobs/submit-resume |
| 4, Company and legal | /about, /solutions, /privacy, /terms, /accessibility, /eeo |

Any change a batch needs in a shared block goes back to the batch 0 owner. Batches do not edit it themselves.

Each page gets an hs-cdo review at 1440 and 390 before its PR goes to hs-qa.

## 4. Review of HS-087 to HS-090 (hs-cdo, 2026-12-19, at 1905, 1440 and 390)

The family holds on every route: night hero, day and night blocks, one footer, the same labels, rows and doors.

**Deviations:**
- **Hire Talent's added service `Cells` and `Prose`, and the dropped proof strip: accepted.** There is no confirmed proof (rule 9).
- **`ModelsSplit` with no video on inner pages: rejected.** The empty night half reads as broken.
  - Outside Home, the models use `Cells` 3 on day, with the model illustrations at 120 wide centred above each title, as on /hire-talent/engagement-models.
  - `ModelsSplit` appears on Home only.
- **`PageHero` growing with a long title: accepted.** It is `min-height` 560 and grows. The h1 is capped at four lines at 1440; past that, hs-cmo shortens the title.
- **Night doors fit their label (minimum 200) and stack full width on phone when a label runs over 17 characters: accepted.**
- **Jobs report as a `RowList`: accepted.**
- **`Prose` without links: rejected.** The legal pages point to the contact form and to .gov sites, so they must link.
  - Inline links: `--color-on-day`, 1px underline at offset 3px. The underline goes 2px on hover and focus-visible. A trailing ↗ marks external links, which open in the same tab.
  - Legal text that says "use the contact form" links to `/contact`.
- **Thin pages:** the system holds on them, and thinness is a content gate.
  - /hire-talent/skill-areas is not shipped thin. It stays out of nav, sitemap and index until `MIN_CONFIRMED_SKILL_AREAS` is met; hs-pm owns the gate.
  - /hire-talent/how-we-work and /solutions pass for review mode as they are.

**Verdicts:**

| Route | Verdict |
|---|---|
| /hire-talent | Revise: replace `ModelsSplit` with `Cells` 3 (above) |
| /hire-talent/engagement-models, /hire-talent/how-we-work | Green |
| /hire-talent/skill-areas | Green on design; held by the gate above |
| /jobs, /jobs/faq, /fraud-alert, /contact, /hire-talent/request-talent, /jobs/submit-resume, /about, /solutions, /accessibility, /eeo | Green |
| /privacy, /terms | Revise: `Prose` links (above) |
| /jobs/[key] | Not reviewed (no open roles). Its first live role is reviewed before it ships |
