# Build plan v2: two engineers, one checkout

Owner: hs-cdo (design split); hs-tpm turns this into tickets under HS-027. Version 2.0, 2026-11-24.

Scope: the system in `components.md` and `tokens.css`. Page compositions wait for part 2 (after the new sitemap). Until then the existing pages keep rendering and compiling on the new components, through the compatibility exports listed below.

## 0. Ground rules for working in parallel in one checkout

- **One working tree, no worktrees.** `df -h ~` showed 2.1 GB free on 2026-11-24; a second worktree with its own install and build needs about 1.5 GB. Run `df -h ~` before any install.
- **File ownership is exclusive.** Each file below has one owner. Touching the other engineer's file requires a message to them first and a one-line note in the PR. Nobody but Engineer 1 edits `src/app/globals.css`, and Engineer 1 edits it only with values from hs-cdo.
- **Commit only your own paths.** `git add <paths>`; never `git add -A` or `git commit -a`. Separate feature branches are not possible in one tree, so work on one branch `hs-027-design-v2` and commit in small, path-scoped commits prefixed `E1:` or `E2:`. Commit and push only when the sponsor says so (CLAUDE.md rule 10); until then commits stay local.
- **Never leave the tree broken.** Both engineers share `npm run typecheck` and the dev server (port 4500). Run `npm run typecheck` before stepping away; a red tree for more than 15 minutes blocks the other engineer. Lint your own paths with `npx eslint <paths>`.
- **Compatibility exports keep pages building:** `Hero` (alias of `HeroFramed`), `FactList` (alias of `FactRows`), `JobList`/`JobCard` re-exported from `src/components/sections/index.ts` until part 2 pages switch.
- **Barrel ownership.** `src/components/sections/index.ts` belongs to Engineer 2. Engineer 1 imports new components by path and sends Engineer 2 the export lines to add.
- **Verification without pages:** each engineer gets one preview route, `noindex`, excluded from `sitemap.ts`, returning `notFound()` when `process.env.VERCEL_ENV === "production"`:
  - Engineer 1: `src/app/system/frame/page.tsx` with fixtures in `src/content/preview-frame.ts`
  - Engineer 2: `src/app/system/content/page.tsx` with fixtures in `src/content/preview-content.ts`
  - Fixture copy is plainly sample text ("Sample role title"), never plausible claims, and the routes are deleted at Gate 3.
- Every job ends with a PR for hs-qa (CLAUDE.md rule 6); with no remote, "PR" means a review package: the commit range, the preview URLs, and the checks run.

## 1. Engineer 1: tokens, motion, frame and scenes

Owns: `src/app/globals.css`, `src/app/layout.tsx`, `src/lib/fonts.ts`, `src/lib/motion.ts`, `src/components/motion/*`, `src/components/layout/*`, `src/components/ui/button.tsx`, `src/components/ui/arrow-link.tsx`, `src/components/ui/arrow.tsx`, `src/components/ui/arrow-circle.tsx`, and in `src/components/sections/`: `Hero.tsx`/`HeroFramed.tsx`, `HeroCentered.tsx`, `Horizon.tsx`, `Schematic.tsx`, `Highlight.tsx`, `StatementPin.tsx`, `StackingCards.tsx`, `DarkBand.tsx`, `CtaBand.tsx`, `StickyAsk.tsx`, `PageHeader.tsx`. Plus `src/app/system/frame/*`, `src/content/preview-frame.ts`.

| Step | Work | Done when (verifiable alone) |
|---|---|---|
| **E1-0 (blocks E2, half a day)** | Paste `tokens.css` into `globals.css`. Fonts: Newsreader without italic; Instrument Sans with `axes: ["wdth"]`; remove IBM Plex Mono. Mechanical replacements across **all** files, done once before E2 starts: `text-[0.9375rem]` → `text-ui`, `text-[2rem] leading-[1.1] tracking-[-0.015em]` → `text-menu`, `font-mono text-meta` → `meta`, `font-mono text-eyebrow …` in `badge.tsx` → `eyebrow`. Add `pt-under-header` to `main`. `motion.ts` values per `motion.md` section 1 | `npm run lint && npm run typecheck && npm run build` clean; `grep -rn "text-\[" src` returns nothing; `grep -rn "font-mono" src` returns nothing; existing pages render (header still the old one) |
| E1-1 | `Reveal` as server component (same props), `RevealObserver` in layout, `TextReveal` | With JS disabled every section on every current page is visible; with JS, below-fold blocks reveal once; reduced motion shows everything static; `grep -rn '"use client"' src/components/motion` lists only `RevealObserver.tsx` |
| E1-2 | Button (accent, ghost, pill, label roll, sizes), ArrowLink, ArrowCircle, Highlight | Preview route shows every variant and state on paper, ink and ember; keyboard focus ring visible on each; reduced motion removes roll and nudge |
| E1-3 | SiteHeader pill, NavLinks, MobileMenu (doors first), delete `HeaderFrame.tsx`; SiteFooter | At 375, 768, 1280: pill contents per `components.md` C1; menu traps focus, Esc closes, focus returns; no horizontal scroll; shadow fades in over 48 px in Chrome, border only in Firefox |
| E1-4 | Section (pb-only spacing, panel surfaces, `rise`), DarkBand, CtaBand, StickyAsk (`aside` and `bar`) | Panels inset 8 → 16 px, radius 20 → 32 px; rise plays in Chrome and Safari 26, static in Firefox and under reduced motion; bar appears after the sentinel and hides at CtaBand; focused input near the bottom is not covered by the bar. **Hand StickyAsk to E2 by end of this step** |
| E1-5 | HeroFramed with PipelineCard; Horizon `ink-hero`; Schematic `pipeline`, `path`, `coverage`, `horizon` | `motion.md` 3.1 checks: scale 1 at scroll 0 and 1.08 at 40 svh; corners ink; curtain covers by 140 svh; not sticky at 375 x 667; h1 is LCP and paints in the first frame; Lighthouse mobile on the preview route ≥ 90 |
| E1-6 | HeroCentered (path draw, Highlight on load, media grow); PageHeader (sentinel, meta) | Path draws in 1.2 s then marker; static under reduced motion and correct without JS; media panel scale ≈ 0.93 at scroll 0, 1 at panel centre |
| E1-7 | StatementPin, StackingCards | Statement lights word by word over 100 svh (70 at 375) in Chrome and Safari 26; fully lit and unpinned in Firefox, reduced motion and no-JS; screen reader reads the sentence once; stacking cards sticky at lg only |
| E1-8 | Send export lines to E2; write the frame section of the hs-qa handoff | All checks in `motion.md` section 7 pass on the preview route |

## 2. Engineer 2: content components, jobs, forms

Owns: `src/components/sections/index.ts` (barrel), and in `src/components/sections/`: `ServiceGrid.tsx`, `FactList.tsx`/`FactRows.tsx`, `RailSection.tsx`, `ProcessSteps.tsx`, `IndustryGrid.tsx`, `SkillAreaGrid.tsx`, `FaqList.tsx`, `Prose.tsx`, `EmptyState.tsx`, `SectionHeading.tsx`, `AudienceDoors.tsx`, `Eyebrow.tsx`, `JobList.tsx` (becomes a re-export shim); `src/components/jobs/*`; `src/components/forms/*`; `src/components/ui/badge.tsx`, `src/components/ui/card.tsx`; `src/content/types.ts`, `src/content/careers.ts` and the new `src/content/jobs.ts`, `src/lib/content.ts` (for the `highlight` RichText segment). Plus `src/app/system/content/*`, `src/content/preview-content.ts`.

| Step | Work | Done when (verifiable alone) |
|---|---|---|
| E2-0 | Wait for E1-0 (half a day). Meanwhile: extend `types.ts` (`Job` fields in `components.md` E3 and E6, `Service.focusAreas`, `Industry`, `SkillArea`, `highlight` segment) and `resolveText` support for `Highlight` (import the component by path from E1 once E1-2 lands; render a plain `mark` until then) | `npm run typecheck` clean; existing jobs in `careers.ts` migrated to the new shape with every unconfirmed field carrying `confirm` |
| E2-1 | Badge and Chip, BoxedCard, Eyebrow, FactRows (3 variants, gating), SectionHeading (`action`, `reveal`, split tone), Prose (`legal`, `article`), EmptyState (4 variants) | Preview route at 375 / 768 / 1280; `dl` semantics confirmed in the accessibility tree; FactRows with 2 confirmed facts falls back from `strip` to `rows`; with 0 renders nothing |
| E2-2 | ServiceCard object + grid rules, ProcessSteps (`sticky-intro`, `row`), FaqList (+ `FaqSection`), RailSection | ServiceCard hover inversion by keyboard and mouse; focus ring visible on ink-hover state; ProcessSteps intro sticky at lg only; FAQ opens by keyboard (Enter, Space) with no height animation; RailSection rail sticky only when `sticky` |
| E2-3 | Jobs: JobCard (row, compact), JobSearchBar (full, compact, 375 card), JobList (toolbar, chips, pagination, empty, loading, error), JobFilters (form + sheet) | With JS disabled: search and filters submit as GET and results update server-side; with JS: filter change keeps focus and announces the count once; 375 has no horizontal scroll; empty `filtered` and `none` states render from content |
| E2-4 | JobDetail, ApplyAside (Copy link island), closed-role state; ApplicationForm `jobRef` | Aside sticky at lg; StickyAsk bar (from E1-4) below lg hides when `#apply` is visible; one h1; JobPosting JSON-LD validates (structured-data test) |
| E2-5 | AudienceDoors (`full`, `compact`, ember door rule), IndustryGrid, SkillAreaGrid (counts from `jobs.ts`) | Ember door switches to stone if the preview page also renders an ember CtaBand; SkillArea counts match `jobs.ts`; tiles reach 44 px targets |
| E2-6 | Forms: FormField and FormParts restyle (52 px fields, 12 px radius, empty select option, pill file button), form card, reassurance line; remove `Reveal` from `FormParts.tsx` | Existing Playwright smoke suite (HS-020) with axe passes on Contact and Careers; error summary and live region behave as before |
| E2-7 | Barrel: add E1's exports and the compatibility aliases | `npm run build` clean; every current route renders |

## 3. Order and the one shared dependency

```
Day 0      E1-0 tokens + fonts + mechanical replacements  ──► both engineers start from here
Day 1-2    E1-1 reveal, E1-2 primitives            |  E2-0 types, E2-1 primitives and content blocks
Day 3-4    E1-3 header/footer, E1-4 panels + StickyAsk ──► (StickyAsk handed to E2)  |  E2-2 content, E2-3 jobs
Day 5-6    E1-5 HeroFramed, E1-6 HeroCentered       |  E2-4 job detail (uses StickyAsk), E2-5 doors and grids
Day 7      E1-7 scenes                              |  E2-6 forms
Day 8      E1-8 + E2-7 integration, joint hs-qa handoff, hs-cdo review on both preview routes
```

Days are sequence, not dates; hs-tpm sets dates against the gates.

Cross-dependencies, all one-directional: E2 needs E1-0 (tokens) before starting, `Button`/`ArrowLink`/`ArrowCircle` (E1-2) for cards and doors, `Highlight` (E1-2) for `resolveText`, and `StickyAsk` (E1-4) for JobDetail. E1 needs nothing from E2 except the barrel at the end. If E1-2 slips, E2 uses the existing `Button` and switches variants later; no blocking.

## 4. Review gates

1. hs-cdo reviews each preview route at 375, 768 and 1280, with reduced motion on and off, before hs-qa.
2. hs-qa runs `motion.md` section 7 plus the CLAUDE.md quality bar on both routes.
3. Part 2 (page layouts) starts only after both routes have a green signal; part 2 removes the compatibility aliases and the preview routes are deleted at Gate 3.
