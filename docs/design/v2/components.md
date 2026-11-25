# Component library v2

Owner: hs-cdo. Ticket: HS-026 part 1. Version 2.0, 2026-11-24. Reads with `direction.md` (palette, type), `motion.md` (patterns referenced as M-3.x) and `tokens.css`.

This is the system any page is assembled from. Page compositions are part 2. Every value is a token or a Tailwind step on the 4 px base; anything not listed here is not in the system.

Conventions:

- **Status:** NEW (new file), CHANGED (existing file named), UNCHANGED.
- **Limits** are characters including spaces, measured on the longest real copy. Over the limit = content problem, not a layout problem.
- **Breakpoints:** base (375), `md` 768, `lg` 1024, `xl` 1280. "Grid" means the 4 / 8 / 12 column `Grid`.
- **Content** always arrives through props from `src/content/*.ts`. No copy in components.
- **Gated content:** any slot fed by a `Fact` renders only when `confirmed()`; a component whose required slot is empty renders `null`.
- **Server by default.** Client components are marked (client).

Summary: **18 NEW, 25 CHANGED, 10 UNCHANGED, 1 deleted** (`HeaderFrame.tsx`). Index at the end.

---

## A. Primitives

### A1. Button: CHANGED `src/components/ui/button.tsx`

- **Purpose.** Every action. `Button` (button) and `ButtonLink` (internal link).
- **Anatomy.** `a|button.btn > span.label-clip > span.label + span.label-dup[aria-hidden] ; Arrow?`
- **Variants.**

| Variant | Rest | Hover / focus-visible | On `.surface-ink` | On `.surface-ember` |
|---|---|---|---|---|
| `accent` (new) | bg `ember`, text `ink` | bg `ember-hover`, label roll (M-3.13) | same (ember on ink reads) | not allowed |
| `primary` | bg `primary`, text `primary-foreground` | bg `primary-hover` | inverts to paper on ink | ink on ember |
| `secondary` | transparent, 1 px `input` border, text `foreground` | border `foreground`, bg `card` | paper border `ink-text-muted` | 1 px ink border |
| `ghost` (new) | no border, text `foreground` | bg `accent` | bg `ink-raised` | bg `rgb(16 24 31 / 0.08)` |

- **Sizes.** `lg` h 56 px, `px-7`, `text-ui` (hero doors, AudienceDoors); `md` (default) h 48 px, `px-6`; `sm` h 40 px, `px-4`, `text-small` 500 (header pill). Radius `rounded-full`. Gap 8 px. Arrow 16 px. Touch target min 44 px: `sm` gets `before:absolute before:-inset-y-1` hit area.
- **States.** hover, focus-visible (global ring, offset 3 px follows the pill), active `scale(0.98)`, disabled (opacity 0.45, no hover), loading (`aria-busy`, spinner 16 px replaces arrow, width locked to idle `min-w`).
- **Limits.** Label ≤ 22. One `accent` per viewport.
- **Responsive.** `w-full sm:w-auto` when it is the only action in a form, door or CtaBand.
- **Motion.** M-3.13: arrow `translateX(3px)` 200 ms; label roll on `accent` only, 320 ms; press 120 ms. `data-motion="transform"`.
- **A11y.** Duplicate label `aria-hidden`; spinner state announced by the form's live region, not the button.
- **Fix.** Replace `text-[0.9375rem]` with `text-ui`; remove `rounded-md`.

### A2. ArrowLink: CHANGED `src/components/ui/arrow-link.tsx`

- Text `text-ui` 500 `foreground` + 16 px arrow; underline on hover/focus (`signal`, 1 px, offset 0.22 em). `min-h-11`. Limit 32. Replace `text-[0.9375rem]` with `text-ui`. Motion M-3.13.

### A3. ArrowCircle: NEW `src/components/ui/arrow-circle.tsx`

- **Purpose.** The object-card affordance (ServiceCard, AudienceDoors compact, SkillAreaGrid).
- **Anatomy.** `span[aria-hidden] (size-11, rounded-full, 1 px border input) > Arrow (rotate -45deg)`.
- **States.** Parent `group-hover`/`group-focus-visible`: bg `signal`, border `signal`, arrow `text-signal-fill-foreground`, rotate 0. 320 ms `--ease-snap`.
- **Responsive.** 44 px everywhere. Always decorative (the parent link carries the name).

### A4. Badge and Chip: CHANGED `src/components/ui/badge.tsx`

- **Badge** labels a fact: `h-6 px-2.5 rounded-full eyebrow tracking-[0.04em]`. Variants `neutral` (stone / ink-soft 8.64), `accent` (ember-soft / ember-strong 5.52, only "New"), `outline` (1 px input, soft), `success`, `error`, `ink` (ink-raised / paper, on ink). Limit 18.
- **Chip** (new export) is a removable applied filter: `h-9 pl-3.5 pr-1.5 rounded-full border border-input bg-card text-small 500` + 28 px round `×` button with `aria-label="Remove {label}"`. Hover border `foreground`. Limit 28.
- Not interactive unless it is a Chip. No decorative badges.

### A5. BoxedCard: CHANGED `src/components/ui/card.tsx`

- `rounded-lg` (16 px) `border border-border bg-card p-6 lg:p-8`. `interactive`: hover border `foreground` 120 ms. No shadow, no lift.

### A6. Eyebrow and IndexNumeral: CHANGED `src/components/sections/Eyebrow.tsx`

- Eyebrow: `eyebrow` utility (condensed 13 px 600 uppercase). Optional leading 6 px `signal` dot (`size-1.5 rounded-full`, 8 px gap) replaces the v1 mono index prefix. Limit 32.
- IndexNumeral: `font-display text-h3 tabular text-signal-text` ("01"). At 24 px+ contexts (ServiceCard top row) use `text-title text-signal` (ember is large text there, 3.36 on surface).

### A7. Highlight: NEW `src/components/sections/Highlight.tsx`

- **Purpose.** The one marked phrase per page (reference C).
- **Anatomy.** `mark[data-mark="load"|"reveal"]` (tokens section 6). Square corners, `padding-inline: 0.12em`, ink text, `ember-mark` fill.
- **Props.** `children` (≤ 4 words, ≤ 28 chars), `trigger: "load" | "reveal"` (default `reveal`; `load` only in a hero h1).
- **Content.** Content files mark it as a `RichText` segment `{ highlight: "..." }`; `resolveText` renders `Highlight`. One per page; hs-qa checks `document.querySelectorAll('mark').length <= 1`.
- **Motion.** M-3.3. **A11y.** `mark` is announced as "highlight" by some readers: acceptable, it is meaningful emphasis.

---

## B. Motion primitives

### B1. Reveal: CHANGED `src/components/motion/Reveal.tsx`

- Becomes a **server** component (drop `"use client"`, drop `motion/react`). Same props: `as` (`div|ul|ol`), `delay` (s), `stagger`, `className`, `itemClassName`. Output per `motion.md` section 2: `data-reveal="up"` with `--d`, or `data-reveal="group"` with children wrapped in `li|div[data-reveal-item]` with `--i`.
- Never inside heroes, page headers, forms, job surfaces, sticky asides.

### B2. RevealObserver: NEW `src/components/motion/RevealObserver.tsx` (client)

- Rendered once in `src/app/layout.tsx` after `<SiteFooter />`. Returns `null`. Logic in `motion.md` section 2. Under 1.5 KB. No dependency on `motion/react`.

### B3. TextReveal: NEW `src/components/motion/TextReveal.tsx`

- **Props.** `as: "h2" | "p"` (p only for a StatementPin-style caption), `text: string` (≤ 90 chars), `id?`, `className?`, `highlight?: string` (substring to wrap in `Highlight trigger="reveal"`).
- **Output.** `<h2 id><span class="sr-only">{text}</span><span aria-hidden data-reveal="words">{word spans with --w}</span></h2>`. Highlight words keep their `data-word` spans inside one `mark`.
- **Budget.** ≤ 4 per page (`motion.md` section 6).

---

## C. Layout

### C1. SiteHeader (floating pill): CHANGED `SiteHeader.tsx`, `NavLinks.tsx`; DELETED `HeaderFrame.tsx`

- **Ruling.** Yes, the header becomes a floating pill. It never hides, shrinks or recolours (M-3.10).
- **Anatomy.**
```
header (fixed, z-50, top header-top, inset-x gutter, mx-auto, max-w-pill)
  div[data-header-pill] (relative, h-header lg:h-header-lg, rounded-full, bg-surface, border border-line, pl-5 pr-2, flex items-center justify-between)
    a Wordmark (home)
    nav[aria-label] (lg+) > ul > li > a NavLink x 3-5
    div actions: ButtonLink ghost sm "Find a job" (md+) ; ButtonLink accent sm "Hire talent" (md+) ; MobileMenu trigger (< lg)
```
- **Content slots.** Nav items 3 to 5, each ≤ 14 chars (final labels come with the part 2 sitemap; nav content in `src/content/nav.ts`). Door labels ≤ 14.
- **NavLink.** `h-10 px-3.5 rounded-full text-ui text-soft`; hover pseudo-element `stone` pill opacity 0 → 1, 120 ms, text `foreground`; current (`aria-current="page"`, also for child routes) `stone` pill shown, text `foreground`.
- **Responsive.**

| Width | Contents |
|---|---|
| 375 | Wordmark, Menu button (44 px). Doors live in the menu and in StickyAsk |
| 768 | Wordmark, "Find a job" ghost sm, "Hire talent" accent sm, Menu |
| 1024+ | Wordmark, nav links, both doors |

- **Over surfaces.** Always `surface` white with ink text: it reads on paper, ink and ember without adapting.
- **Page offset.** `main` in `src/app/layout.tsx` carries `pt-under-header`, so every page clears the pill with no per-page work. `HeroFramed` cancels it with `-mt-(--spacing-header-offset)` so its frame starts at the top of the viewport and the pill floats inside it (pill top 16 → 24 px; frame inset 8 → 16 px; the pill sits 8 px inside the frame).
- **A11y.** Focus order: skip link, wordmark, nav, Find a job, Hire talent (or Menu). Skip link is fixed at the pill position. `nav` landmark labelled. Fixed header must never cover focused content: `scroll-padding-top` set in tokens.

### C2. MobileMenu: CHANGED `src/components/layout/MobileMenu.tsx` (client)

- **Anatomy.** Radix Dialog. Trigger: `button` "Menu" + 20 px two-line icon, `aria-expanded`, `aria-controls`. Content: `div` fixed `top-header-top inset-x-gutter`, `rounded-xl` 24 px, `bg-surface`, `shadow-lg`, `p-4`, `max-h-[calc(100svh-2*var(--spacing-header-top))] overflow-y-auto`.
```
panel
  row: Wordmark + Close button (same position as Menu)
  doors: ButtonLink accent lg "Hire talent" (w-full) ; ButtonLink primary lg "Find a job" (w-full)  gap 8, mt-6
  nav > ul > li > a (h-14, border-b line, text-menu serif, flex justify-between, ArrowCircle-free arrow 20 px)
  meta: email (confirmed only), mt-6
```
- Doors come before links: on phones, the two front doors are the menu.
- Backdrop `ink/40`. Focus trapped, Esc closes, scroll locked, focus returns to trigger. Motion M-3.11.
- Replace `text-[2rem]` / `text-[0.9375rem]` with `text-menu` / `text-ui`.

### C3. SiteFooter: CHANGED `src/components/layout/SiteFooter.tsx`

- **Anatomy.**
```
footer.surface-ink (full-bleed, rounded-t-panel, mt-0)
  HorizonField compact, marker 96, surface ink (pt-16)
  Container > Grid
    brand (lg cols 1-5): Wordmark, positioning line (lead, soft, ≤ 120), door row: accent md "Hire talent" + secondary md "Find a job"
    nav (lg cols 7-12): 3 or 4 columns, eyebrow heading + links (text-small soft, min-h-8): For employers / For consultants / Company / Legal (final groups follow the sitemap)
  bottom row: border-t ink-line, meta: © year legal name · address (confirmed only)
  noscript target: id="site-nav" on the nav
```
- Copyright row uses `meta` (replaces `font-mono text-meta`).
- No giant fitted wordmark (template trope), no social icons until confirmed.
- 375: brand, then link columns 2-up, then bottom row stacked.

### C4. Section: CHANGED `src/components/layout/Section.tsx`

- **Spacing** prop: `default` → `pb-section` (bottom only), `sm` → `pb-section-sm`, `none`. The header offset lives on `main`, not on sections.
- **Surface** prop: `paper` (default) | `ink` | `ember` | `stone`. Non-paper surfaces render as a framed panel: `<section class="pb-section"><div class="panel-frame surface-{x} py-section" data-rise?>` + `Container`. Full-bleed stone bands are retired.
- **rise** boolean (default true for `ink` and `ember`): adds `data-rise` (M-3.9).

### C5. Container, Grid, Wordmark: UNCHANGED

---

## D. Heroes and headers

### D1. HeroFramed (variant A): CHANGED `src/components/sections/Hero.tsx` → renamed `HeroFramed.tsx` (keep `export { HeroFramed as Hero }` until part 2 pages switch)

- **Purpose.** Home and audience-landing hero: the framed ink panel that opens to full bleed on scroll, with a non-photo centrepiece.
- **Anatomy.**
```
div[data-hero-track]
  div[data-hero-stage] (sticky at md+ tall viewports)
    section[aria-labelledby] [data-hero-frame].surface-ink (mt-frame mx-frame, rounded-panel, overflow-clip,
        h-[calc(100svh-2*var(--spacing-frame))] at md+, min-h-[calc(100svh-2*var(--spacing-frame))] below)
      HorizonField hero (absolute, inset-x-0 bottom-0, h 45% of frame, paper lines, marker from props)
      div[data-hero-content] (relative, Container, pt-[calc(var(--spacing-header-offset)+2rem)], Grid)
        Eyebrow? (dot)
        h1.text-display (max-w-[14ch]) — may contain one Highlight trigger="load"
        p.text-lead.text-soft (max-w-measure)
        actions: ButtonLink accent lg + ButtonLink secondary lg (on ink)   — or JobSearchBar compact
        FactRows inline? (≤ 3 confirmed facts, on ink)
        PipelineCard (lg: absolute right-[gutter] bottom-[gutter], w-[22.5rem]; < lg: in flow after actions, w-full)
  div[data-hero-dwell]
  {children}  ← the next section, rendered inside <div data-curtain>
```
- **PipelineCard** (part of HeroFramed): `bg-surface text-ink rounded-lg shadow-lg p-6`; header row: `eyebrow` label (≤ 28, e.g. "How a requisition moves") + `meta` caption "Illustrative"; body: `Schematic variant="pipeline"` with 4 or 5 stage labels (≤ 14 each) and one `current` index. No numbers, no client names, no outcomes.
- **Props.** `eyebrow?` (≤ 32), `title: RichText` (≤ 60, 2 to 3 lines at 1280), `lead: RichText` (≤ 160), `primary: Link`, `secondary?: Link`, `search?: boolean` (renders JobSearchBar compact instead of secondary), `facts?: FactItem[]` (≤ 3), `pipeline?: { label, caption, stages: string[], current: number }`, `marker: number`, `children` (curtain section).
- **Grid at 1280.** Text cols 1-8; card overlays cols 9-12 at the bottom; lead cols 1-6. At 768: text cols 1-8 (full), card in flow. At 375: single column; h1 44 px, 3 to 4 lines.
- **Motion.** M-3.1. Horizon lines draw on load; text static.
- **A11y.** h1 is the LCP and is never in `[data-reveal]`. Paper on ink 16.44. PipelineCard schematic is `role="img"` with an `aria-label` that lists the stages. The curtain section is a normal `section` in DOM order; nothing is hidden from AT by the overlap.

### D2. HeroCentered (variant B): NEW `src/components/sections/HeroCentered.tsx`

- **Purpose.** Text-led hero for audience landings and the jobs entry: centred serif headline, a line that draws itself, then a media panel that grows on scroll.
- **Anatomy.**
```
section[aria-labelledby] (pt-12 lg:pt-20 below main's header offset, text-center, overflow-clip)
  Container > div (mx-auto max-w-[56rem] flex flex-col items-center gap-6)
    Eyebrow?
    h1.text-display (max-w-[16ch]); line 2 may be one Highlight trigger="load"
    p.text-lead.text-soft (max-w-[36rem])
    actions: JobSearchBar (full) | two ButtonLinks lg
  Schematic variant="path" (w-full, h-40 md:h-56 lg:h-70, mt-12 lg:mt-16, aria-hidden)
  div[data-media-grow] (Container, mt-0)  ← media slot
    div.panel (rounded-panel, surface-stone or surface-ink, p-4 md:p-6 lg:p-8, min-h-[20rem])
      {media}: a live preview (e.g. JobList compact of the 3 newest real jobs), a Schematic pipeline, or FactRows
```
- **Props.** `eyebrow?` (≤ 32), `title` (≤ 56; second line ≤ 28 if highlighted), `lead` (≤ 140), `actions` (`{ kind: "search" } | { kind: "buttons", primary, secondary? }`), `media?: ReactNode` (server-rendered component, never an image), `mediaSurface: "stone" | "ink"`.
- **Responsive.** 375: h1 44 px 3 lines, lead 3 lines, search stacks (D-E2), path 160 px tall, media panel full width radius 20. Media panel top sits at 68% to 80% of a 1280 x 800 viewport (it peeks).
- **Motion.** M-3.2 path draw on load; M-3.3 highlight on load; media grow 0.92 → 1 (M-3.9). Text static.
- **A11y.** Path is decorative (`aria-hidden`). Media content keeps its own semantics (headings inside media are `h2`).

### D3. PageHeader: CHANGED `src/components/sections/PageHeader.tsx`

- Interior header for pages that need no hero. `section pt-8 lg:pt-12` (under main's header offset); Grid: back link? (ArrowLink reversed, `meta`), Eyebrow, `h1.text-h1` (≤ 60), lead (≤ 200), meta line (`meta`, replaces `font-mono text-meta`), optional actions (≤ 2 buttons). Optional `HorizonField compact` below (default on, marker per page). Adds an `id` sentinel at its bottom edge for StickyAsk (`data-ask-sentinel`).
- No motion on text.

### D4. SectionHeading: CHANGED `src/components/sections/SectionHeading.tsx`

- Adds `action?: Link` (ArrowLink "All jobs", bottom-aligned at the right on `lg`, below the content on mobile via a `mobileActionAfter` render prop in the consuming component), `reveal?: boolean` (default true: h2 rendered through `TextReveal`), `tone?: "default" | "split-tone"` (second clause of the title in `text-soft`, static, like reference A; pass `titleMuted` ≤ 40 chars).
- Limits: title ≤ 70, lead ≤ 220.

---

## E. Audience and jobs

### E1. AudienceDoors: NEW `src/components/sections/AudienceDoors.tsx`

- **Purpose.** The dual front door: "I'm hiring" / "I'm looking for work".
- **Variants.** `full` (section) and `compact` (strip inside a page or under a hero).
- **Anatomy (full).**
```
section > ul[data-reveal="group"] (grid md:grid-cols-2 gap-2 md:gap-3, panel-frame margins)
  li[data-reveal-item] > article.surface-ink (employers)  | article.surface-ember (consultants)
    rounded-panel p-8 md:p-10 lg:p-12, min-h-[26rem] lg:min-h-[32rem], flex flex-col
      Eyebrow (≤ 24)            e.g. "For employers"
      h2.text-h2 (≤ 48)         the door's promise
      ul points (mt-8, 3 items ≤ 80 each, border-t rule-strong first, hairlines, py-3, text-body)
      mt-auto actions: ButtonLink (ink door: accent lg; ember door: primary lg) + ArrowLink (≤ 28)
```
- **Anatomy (compact).** Two whole-card links side by side (`md:grid-cols-2`, gap 12): `rounded-lg border p-6 flex items-center justify-between min-h-24`, Eyebrow + `text-title` label (≤ 32) + ArrowCircle. Hover per M-3.13 arrow circle.
- **Ember door** consumes the page's one ember surface; if the page already has an ember CtaBand, the consultant door uses `surface-stone`.
- **Responsive.** 375: stacked, min-height auto, p-6. 768+: side by side.
- **Motion.** Card entrance stagger (M-3.6), 2 items.
- **A11y.** Each `article` is labelled by its h2. In `compact`, the link's name is the label; Eyebrow included via `aria-describedby`.

### E2. JobSearchBar: NEW `src/components/jobs/JobSearchBar.tsx`

- **Purpose.** The consultant's front door. Works with no JS: a `GET` form to the jobs route.
- **Anatomy (full, md+).**
```
form[role="search"][action="/jobs"][method="get"][aria-label]
  div (h-16, rounded-full, bg-surface, border border-input, pl-2 pr-2, flex items-center, shadow-xs)
    div field (flex-1, px-5): label.label "Keywords" (block, text-muted-foreground) + input[name=q] (h-6, text-body, bare)
    span divider (w-px h-8 bg-line)
    div field (w-[16rem], px-5): label "Location" + input[name=location] (or select of states when the list is confirmed)
    Button accent md "Search jobs" (+ search icon 16 px)
```
- **Compact** (inside HeroFramed on ink): same pill, h-14, one field (keywords) + button.
- **375.** Becomes a card: `rounded-xl bg-surface border p-2`; fields stack as 56 px rows with labels visible above input text and a hairline between; button `w-full` lg.
- **Limits.** Labels ≤ 14; placeholders are examples only (≤ 28) and never replace labels.
- **States.** focus-within: pill border `foreground` + the input's own ring (ring offset 2 px inside the pill's padding). Values persist from the URL on the jobs page.
- **Motion.** None.
- **A11y.** Visible labels bound with `for`/`id`; `role="search"`; button has visible text. Input font 17 px (no iOS zoom).

### E3. JobCard: CHANGED, moved from `src/components/sections/JobList.tsx` to `src/components/jobs/JobCard.tsx`

- **Purpose.** One open role, scannable in two seconds.
- **Content shape** (extends `Job` in `src/content/types.ts`): `slug`, `ref` (job reference shown as meta, ≤ 12), `title` (≤ 70), `location` (`{ city, state } | "Remote"`), `workModel` (`Onsite | Hybrid | Remote`), `engagement` (`Contract | Contract-to-hire | Full-time`), `duration?` (≤ 16, e.g. "12 months"), `payRange?` (`{ min, max, unit: "hour" | "year" }`, Fact-gated), `skillArea` (slug), `skills` (≤ 6, each ≤ 20), `postedAt` (ISO), `summary` (≤ 180), plus detail fields (E6).
- **Anatomy (row, default).**
```
article (relative, rounded-lg, border border-line, bg-card, p-5 md:p-6, grid lg:grid-cols-12 lg:gap-x-8, transition-colors)
  header (lg:col-span-8)
    p.meta: ref · posted (time[datetime], "Posted 3 days ago") · Badge accent "New" (≤ 7 days)
    h3.text-h3 (mt-2) > a (href /jobs/[slug], after:absolute after:inset-0 after:rounded-lg)  ← stretched link
    p.text-soft.text-small (mt-2, ≤ 180)
    ul skills (mt-4, flex-wrap gap-1.5): Badge outline x ≤ 4 (+ "+2" Badge neutral)
  dl facts (lg:col-span-3, mt-4 lg:mt-0, grid grid-cols-2 lg:grid-cols-1 gap-y-2)
    dt.sr-only + dd.text-small: location (map-pin 16) · work model · engagement (+ duration) · pay range (confirmed only)
  span arrow (lg:col-span-1, justify-self-end, self-center, aria-hidden)
```
- **Variant `compact`** (media panels, related roles): title, location · engagement, arrow; `p-5`, no summary, no skills.
- **States.** hover / focus-within: border `foreground`, title underline `signal`, arrow `translateX(4px)`. Focus ring drawn on the stretched link's `::after` (`focus-visible:after:outline-2 after:outline-ring after:outline-offset-2`). Visited: no change.
- **Responsive.** 375: single column; facts 2-up grid under the summary; skills ≤ 3 shown.
- **Motion.** Hover only. No reveal.
- **A11y.** One link per card (the title). Facts in a `dl`. Dates as `time`. "New" badge has text, not colour only.

### E4. JobList: CHANGED, moved to `src/components/jobs/JobList.tsx`

- **Purpose.** Results with filters, count, sort, applied chips, pagination and empty states.
- **Anatomy.**
```
div (Grid)
  aside JobFilters (lg: cols 1-3, sticky top-[calc(var(--spacing-header-offset)+1rem)], self-start)
  div results (lg: cols 4-12)
    div toolbar (flex items-center justify-between, pb-4, border-b rule-strong 2px)
      p[role="status"][aria-live="polite"] count: "24 open roles" (text-ui 600)
      div: Button secondary sm "Filters (n)" (< lg) + select sort (Newest first | Oldest first), label "Sort" visually present
    ul chips (mt-4, flex-wrap gap-2): Chip per applied filter + ghost sm "Clear all"   (only when filters applied)
    ol jobs (mt-6, flex flex-col gap-3) > li > JobCard
    nav pagination (mt-10): ButtonLink secondary md "Show 20 more" (href ?page=n+1); meta "Showing 1-20 of 64"
```
- **Empty states** (EmptyState, J-variants): `filtered` (no match: title "No roles match these filters" ≤ 48, body ≤ 160, actions "Clear filters" secondary + "Send your résumé" accent to the general application) and `none` (no open roles at all; one action to the general application + "Get notified" only if a confirmed channel exists).
- **Loading** (JS on, filter change pending): results `aria-busy="true"`, `opacity-60` on the list (no skeleton flash under 300 ms; after 300 ms show 3 skeleton rows `h-36 rounded-lg bg-stone`). **Error** (data fetch fails, future ATS): EmptyState `error` with retry link.
- **Responsive.** < lg: filters in a sheet (E5), toolbar wraps to two rows at 375.
- **Motion.** None (task surface). Count change announced politely.
- **A11y.** Results `ol` labelled by an `h2` (sr-only allowed: "Search results"). Focus stays on the control that changed. Pagination is a link, works without JS.

### E5. JobFilters: NEW `src/components/jobs/JobFilters.tsx` (client, progressive)

- **Anatomy.**
```
form[method="get"][action="/jobs"][aria-label="Filter jobs"]
  input[type=hidden name=q], [name=location] (carry search)
  fieldset x 5 (border-t line, py-5)  legend.label
    Engagement: checkbox x 3            Work model: checkbox x 3
    Skill area: checkbox x ≤ 10 (show 6 + "Show all" disclosure button)
    State: select (only states with open roles)
    Posted: radio x 3 (Any time | Past 7 days | Past 30 days)
  Button primary md "Apply filters" (visible without JS; visually hidden but kept as submit with JS)
```
- **Controls.** Checkbox row `min-h-11 flex items-center gap-3 text-small`; box 20 px `rounded-xs border-input`, checked `bg-primary` with 12 px check; option count in `meta` at the right ("12"), from real data.
- **With JS.** On change: `router.replace(url, { scroll: false })` inside `startTransition`; server re-renders results; focus stays on the control.
- **< lg.** Rendered inside a Radix Dialog sheet from the bottom: `rounded-t-xl bg-surface max-h-[85svh]`, sticky footer with "Show 24 roles" primary (live count) + "Clear" ghost. Slide `translateY(100%)` → 0, 280 ms `--ease-in-out`; reduced motion: opacity 120 ms.
- **A11y.** `fieldset`/`legend` for every group; native inputs; the sheet traps focus and returns it to "Filters (n)".

### E6. JobDetail and ApplyAside: NEW `src/components/jobs/JobDetail.tsx`, `src/components/jobs/ApplyAside.tsx`

- **Purpose.** Job detail layout with the apply action always in reach.
- **Detail content** (extends `Job`): `overview` (RichText ≤ 600), `responsibilities` (≤ 10 × ≤ 160), `requirements` (≤ 10 × ≤ 160), `niceToHave?` (≤ 6), `clientDescriptor?` (Fact-gated, ≤ 80, e.g. sector and size, never a name without permission), `status: "open" | "closed"`.
- **Anatomy.**
```
article
  header (pt-8 lg:pt-12, pb-12)
    ArrowLink back "All jobs" (keeps the previous query string)
    p.meta: ref · Posted {date} · Badge "New"?
    h1.text-h1 (≤ 70, max-w-[22ch])
    FactRows variant="strip" (Location, Work model, Engagement, Duration, Pay range, Skill area)  — ≥ 3 confirmed
    div data-ask-sentinel
  Section > Grid
    div main (lg cols 1-7): Prose variant="article": h2 Overview, Responsibilities (ul), Requirements (ul), Nice to have, About the client (confirmed only), How to apply
    aside ApplyAside (lg cols 9-12, sticky top-[calc(var(--spacing-header-offset)+1rem)], self-start)
  Section id="apply" (pb-section): h2 "Apply for this role" + ApplicationForm with job ref prefilled (hidden input)
  StickyAsk bar (< lg): "Apply for this role" → #apply
```
- **ApplyAside.** `BoxedCard` `rounded-lg p-6`: Eyebrow "This role", `text-h4` title (repeat, ≤ 70), compact facts (`meta` rows with icons), Button accent md `w-full` "Apply now" → `#apply`, Button ghost sm "Copy link" (client island; on success the label becomes "Link copied" for 2 s, announced via `aria-live`), `text-small text-soft` reassurance (≤ 120, confirmed promise only, e.g. who reviews and when).
- **Closed role.** h1 keeps; a `Badge neutral` "Closed" in meta; ApplyAside replaced by EmptyState inline "This role is filled" + ArrowLink to similar roles (same skill area); apply section removed; JSON-LD omitted.
- **Responsive.** < lg: single column; aside content collapses into the StickyAsk bar; the strip becomes 2-up rows.
- **Motion.** None except StickyAsk bar (M-3.12) and hover.
- **A11y.** One h1; h2s for sections; the aside is `aside[aria-label="Apply"]`. `JobPosting` JSON-LD via `JsonLd` (engineering, listed here so it is not forgotten).

### E7. StickyAsk: NEW `src/components/sections/StickyAsk.tsx`

- **Purpose.** Keep the page's ask in view on long pages (fixes "the call to action scrolls away").
- **Variants.**
  - `aside` (server): for pages with a right rail (RailSection, JobDetail). `BoxedCard` sticky `top-[calc(var(--spacing-header-offset)+1rem)]`; Eyebrow (≤ 24), prompt (`text-h4`, ≤ 60), 1 to 3 focus terms (`meta`, ≤ 24 each), Button accent md `w-full` (≤ 22), reassurance (`text-small soft`, ≤ 120). Hidden below `lg`.
  - `bar` (client): below `lg` only. `div[data-ask-bar][data-visible]` fixed `inset-x-2 bottom-[calc(0.5rem+env(safe-area-inset-bottom))]`, `rounded-full bg-surface border shadow-float h-16 pl-5 pr-2 flex items-center justify-between`; prompt `text-small 600` (≤ 32, truncation banned: shorten copy) + Button accent sm (≤ 16).
- **Behaviour.** Bar shows when `[data-ask-sentinel]` leaves the viewport, hides when the page's CtaBand, `#apply` section or footer enters. Motion M-3.12. Not rendered without JS.
- **A11y.** Bar is a `div` region `aria-label` with the prompt; it is not a dialog and does not trap focus. `scroll-padding-bottom` rule keeps focused fields clear of it. Never covers the cookie notice or form submit (hides when `#apply` is in view).

---

## F. Scroll scenes and panels

### F1. StatementPin: NEW `src/components/sections/StatementPin.tsx`

- **Purpose.** One sentence the visitor must read, written as they scroll.
- **Anatomy.**
```
section[data-statement-track][aria-labelledby]
  div[data-statement-stage] (grid place-items-center, py-section when not pinned)
    Container > div (mx-auto max-w-[24ch] text-center)
      Eyebrow? (≤ 24, mb-6)
      h2#id.text-statement > span.sr-only {text} + span[aria-hidden] > span[data-word][data-statement-word] style="--i;--n"
      p.meta? caption (≤ 80, mt-8)
```
- **Props.** `text` (≤ 18 words, ≤ 110 chars), `highlight?` (≤ 4 words inside `text`), `eyebrow?`, `caption?`, `surface: "paper" | "ink"` (ink renders inside a DarkBand panel: the band supplies the frame).
- **Motion.** M-3.7. Budget: 1 per page.
- **A11y.** One clean accessible name. Statement words at 0.2 are a transient scroll state only.

### F2. StackingCards: NEW `src/components/sections/StackingCards.tsx`

- **Purpose.** 3 to 5 substantial items as full cards that stack.
- **Anatomy.**
```
ol (flex flex-col gap-6)
  li > article[data-stack-card] style="--i" (rounded-panel, border border-line, bg-card, p-8 lg:p-12,
        min-h-[clamp(28rem,70svh,40rem)] at lg, grid lg:grid-cols-12 lg:gap-x-8)
    div (lg cols 1-6): span.text-numeral.text-signal "01" ; h3.text-title (≤ 40, mt-6) ; p.text-body.text-soft (≤ 320, mt-4) ;
                       ul terms (mt-6, ≤ 5 × ≤ 32, CapabilityList style)
    div (lg cols 8-12): Schematic (variant per item) inside a stone panel rounded-lg, aspect-[4/3]  — optional
```
- Alternate card backgrounds are banned; every card is `card` white so the stack reads as one deck.
- **Responsive.** < lg: normal flow, numeral 56 px, schematic below text.
- **Motion.** M-3.8. Budget: 1 per page.
- **A11y.** Ordered list; each card's h3 inside. No content hidden by stacking for AT (DOM order is reading order).

### F3. DarkBand: NEW `src/components/sections/DarkBand.tsx`

- **Purpose.** The mid-page change of surface (reference D) carrying proof we can stand behind: confirmed facts, a statement, the process, industries.
- **Anatomy.** `Section surface="ink" rise` + `SectionHeading` (reveal) + one child component: FactRows `display`, StatementPin `ink`, ProcessSteps, IndustryGrid or AudienceDoors compact.
- **Props.** `id`, `eyebrow?`, `title` (≤ 70), `lead?` (≤ 220), `children`.
- **Rules.** One per page; never adjacent to the hero frame, a CtaBand or the footer; never filled with invented numbers. If its child renders null (e.g. fewer than 3 confirmed facts), the whole band renders null.
- **Motion.** Panel rise (M-3.9), h2 word reveal, content block reveal.

### F4. CtaBand: CHANGED `src/components/sections/CtaBand.tsx`

- **Anatomy.** `Section surface="ink"|"ember" rise spacing="default"` > Grid: h2 (`text-h1` size, ≤ 48, lg cols 1-8), body (lead, ≤ 220: removes the objection: who replies, how fast, what it is not; confirmed promises only), actions (lg: bottom-right, cols 9-12, `justify-end`): primary + secondary, or the dual-door pair. `HorizonField compact` (marker per page) at the panel bottom, `aria-hidden`.
- **Variants.** `single` (one action), `doors` (Hire talent accent + Find a job secondary-on-ink, or on ember: primary + secondary).
- **Spacing to footer.** `pb-section` paper gap, then the footer's rounded top.
- **Motion.** Panel rise; h2 word reveal.
- **Fix.** It no longer merges with the footer (inset panel vs full-bleed sheet).

---

## G. Content components

### G1. ServiceCard and ServiceGrid: CHANGED `src/components/sections/ServiceGrid.tsx`

- **Purpose.** A service (or solution) as an object, not a list row.
- **Content addition.** `focusAreas: readonly string[]` (exactly 3, each ≤ 24) on `Service` (E2 owns `types.ts`).
- **Anatomy.**
```
a (group, flex flex-col, rounded-lg, border border-line, bg-card, p-6 lg:p-8, min-h-[20rem] lg:min-h-[22.5rem],
   transition-colors duration-(--dur-base), hover:bg-ink hover:text-paper hover:border-ink, data-motion="transform")
  div top (flex justify-between items-start): span numeral.text-title.text-signal-text tabular "01" (hover: text-ember-glow) ; ArrowCircle
  div spacer (flex-1, min-h-12)
  h3.text-title (≤ 40)   ← accessible name
  p.text-soft (mt-3, ≤ 140; hover: text-ink-text-muted)
  p.meta (mt-5): focus terms joined by " · "  (hover: text-ink-text-muted)
```
- **Grid.** `ul` group: 1 col (375), 2 (768), 3 (1024+), gap 12 px / 16 px at lg. Never leave an empty track: 6 or 3 items use 3 columns; 4 or 5 items use 2 columns at every width from 768.
- **Variant `row`** retained for a dense index, using the same object styling (rounded, bordered) at full width with title and summary side by side at lg.
- **States.** Hover/focus-visible inversion (colour transitions only) + ArrowCircle. Focus ring on the card (offset 3 px, `ring` on paper = ember-strong).
- **Motion.** Card entrance stagger (M-3.6).
- **A11y.** Title is the accessible name; `aria-describedby` lists the summary id and the focus-terms id. Numeral and ArrowCircle are `aria-hidden`.
- **Fix.** Remove `text-[0.9375rem]`, the "Explore" label and the EmberBar.

### G2. FactRows: CHANGED `src/components/sections/FactList.tsx` → renamed `FactRows.tsx` (keep `FactList` export alias until part 2)

- **Purpose.** Label and value rows: the honest substitute for a stats band or logo strip.
- **Anatomy.** `dl` with `border-t-2 border-rule` (strong opening rule) then rows `div.border-b.border-line.py-4` > `dt.label` + `dd`.
- **Variants.**

| Variant | Layout | Value style | Use |
|---|---|---|---|
| `rows` (default) | `sm:grid sm:grid-cols-[10rem_1fr] gap-x-6`; 375: label above value | `text-body` | About facts, contact details |
| `strip` | `grid grid-cols-2 lg:grid-cols-{n}` (n 3 to 6), label above value, `border-l` hairlines between columns at lg, `px-0 lg:px-5` first column flush | `text-body 500` | Job detail facts, hero facts |
| `display` | `grid md:grid-cols-3`, label above value | `font-display text-h2` | Confirmed facts on a DarkBand (e.g. headquarters city) |

- **Props.** `facts: FactItem[]` (label ≤ 20, value ≤ 60; display ≤ 24), `variant`.
- **Gating.** Unconfirmed values dropped; `strip` and `display` need ≥ 3 confirmed or fall back to `rows`; 0 confirmed renders null.
- **Motion.** `strip`/`display`: card entrance stagger on rows; `rows`: block reveal. None on job pages.
- **A11y.** True `dl`/`dt`/`dd`. Links in values (mailto/tel) keep the ember underline.

### G3. RailSection: NEW `src/components/sections/RailSection.tsx`

- **Purpose.** Reference C's inner-page form: heading in a left rail, narrow text column right.
- **Anatomy.**
```
Section > Grid (border-t-2 border-rule pt-8 lg:pt-10)
  div rail (lg cols 1-4; lg:sticky lg:top-[calc(var(--spacing-header-offset)+1rem)] lg:self-start when sticky=true)
    Eyebrow? ; h2 (TextReveal, ≤ 60) ; InShort? (mt-8: BoxedCard stone p-5, eyebrow "In short", ul 3 × ≤ 90, signal dash bullets)
    StickyAsk aside? (mt-8, only when `ask` is passed and sticky=true)
  div body (lg cols 6-12, max-w-prose): children (Prose, FactRows, FaqList, CapabilityList, ProcessSteps list)
```
- **Props.** `id`, `eyebrow?`, `title`, `inShort?: string[3]`, `sticky?` (default true when body is taller than 1.5 rail heights: caller decides), `ask?: StickyAsk props`, `children`.
- **Responsive.** < lg: rail above body, not sticky, InShort full width.
- **Motion.** h2 word reveal; body block reveal (except job and legal pages).

### G4. ProcessSteps: CHANGED `src/components/sections/ProcessSteps.tsx`

- **Variants.** `sticky-intro` (new default): Grid; intro lg cols 1-4 sticky (`top-[calc(var(--spacing-header-offset)+2rem)]`): Eyebrow, h2 (≤ 50), lead (≤ 200), optional Button; steps lg cols 6-12 `ol`. `row` (v1 horizontal) kept for short 3-step uses inside a DarkBand.
- **Step anatomy.** `li.border-t.border-line.pt-6.pb-10 grid grid-cols-[auto_1fr] gap-x-6 lg:block`: numeral `text-numeral text-signal tabular` (ember large text 3.08 on paper; on ink 5.34) "01", h3 (≤ 40, lg:mt-4), body (`text-soft`, ≤ 220, mt-3).
- **Props.** `steps: TitledItem[]` (3 to 5; `confirm` drops a step; < 3 confirmed renders null), `intro?`.
- **Responsive.** < lg: stacked, not sticky, numeral 56 px beside title.
- **Motion.** Card entrance stagger on steps.
- **A11y.** `ol`; numerals `aria-hidden` (order is semantic).

### G5. IndustryGrid: NEW `src/components/sections/IndustryGrid.tsx`

- **Purpose.** Industries Horizon places consultants in. Ledger look (reference C), distinct from ServiceCard objects.
- **Content.** `industries: Gated & { name ≤ 28, line ≤ 90, roles?: string[] ≤ 4 × ≤ 24, href? }[]` (6 to 9 items; every item needs sponsor confirmation).
- **Anatomy.** `ul` grid 1 / 2 / 3 cols, `border-t-2 border-rule`; each `li` `border-b border-line py-6 md:pr-8` (hairlines; no boxes): `h3.text-title` + `p.text-soft.text-small mt-2` + `p.meta mt-3` roles joined by " · ". If `href`: whole cell is a link with an arrow at the title's right and `hover:text-signal-text` on the title.
- **Responsive.** 375: 1 column. 768: 2. 1024+: 3.
- **Motion.** Card entrance stagger.
- **A11y.** List semantics; each h3 is the link's name when linked.

### G6. SkillAreaGrid: NEW `src/components/sections/SkillAreaGrid.tsx`

- **Purpose.** Technology areas consultants are placed in, each a door into the job search.
- **Content.** `areas: { slug, name ≤ 24, skills: string[] (4 to 6, each ≤ 20) }[]` (6 to 12). Open-role count is computed from `src/content/jobs.ts` (real data, never typed by hand).
- **Anatomy.** `ul` grid 1 / 2 / 3 / 4 cols (375 / 768 / 1024 / 1280), gap 12: `a` tile `rounded-lg bg-stone p-6 min-h-[13rem] flex flex-col` → `/jobs?area={slug}`: top row `text-title` name + ArrowCircle; `ul` skills (mt-auto pt-6, flex-wrap gap-1.5, Badge outline); `p.meta mt-4` "{n} open roles" (only when n > 0; `aria-live` not needed).
- **States.** Hover/focus: bg `card`, border `foreground`, ArrowCircle fill.
- **Motion.** Card entrance stagger.
- **A11y.** Link name = area name + count ("Salesforce, 4 open roles") via `aria-label` composed from content.

### G7. FaqList: CHANGED `src/components/sections/FaqList.tsx`

- Native `details` kept. Anatomy changes: `summary` `py-6 text-h4`; icon becomes a 32 px circle (`border border-input rounded-full`) with a plus that rotates 45° when open (200 ms); answer `p.text-soft max-w-prose pb-6 pr-12`, opacity 0 → 1 on open (`[open] > p` animation 200 ms, no height animation). First rule `border-t-2 border-rule`.
- **New variant `split`** (wrapper `FaqSection`, same file): Grid; intro lg cols 1-4 (h2 ≤ 40, lead ≤ 160, Button secondary) + list lg cols 6-12.
- Limits: question ≤ 90, answer ≤ 400. Items with `confirm` dropped.

### G8. Prose: CHANGED `src/components/sections/Prose.tsx`

- `max-w-prose` (640 px). Variants: `legal` (v1 behaviour: h2 sans `text-h3`), `article` (h2 `font-display text-title`, `mt-14 mb-4`; h3 `text-h4`; lists with `signal` dash markers as CapabilityList; `strong` ink). Body `text-body text-soft`; key phrase in ink via `strong` (reference C's grey paragraph with an ink phrase).

### G9. EmptyState: CHANGED `src/components/sections/EmptyState.tsx`

- `BoxedCard rounded-lg p-8 lg:p-10 max-w-narrow`; optional `HorizonField` mini (h-16, marker `null`) at the top; title (`h2`/`h3` by prop, `text-h3`, ≤ 48); body (≤ 200); actions ≤ 2 (accent/secondary buttons or ArrowLink).
- **Variants.** `default`, `filtered` (two actions), `error` (`role="alert"` on the title region, retry link), `inline` (no box, no field; for asides).

### G10. Schematic: NEW `src/components/sections/Schematic.tsx`; HorizonField and HorizonRule CHANGED `src/components/sections/Horizon.tsx`

- **Purpose.** Stands wherever a reference uses a photo or a chart. Drawn in our line language; never implies data.
- **Variants.**

| Variant | Drawing (inline SVG, `vector-effect: non-scaling-stroke`) | Props | Use |
|---|---|---|---|
| `pipeline` | Horizontal 1 px line; 4 or 5 nodes (10 px circles, `border` ink, fill surface); current node filled `signal` with a 4 px ring of background; labels under nodes in `meta`; segment up to current drawn 2 px ink, after it 1 px `line` | `stages: string[]` (≤ 14 each), `current` | Hero PipelineCard, StackingCards |
| `path` | Flat horizon from x 0 to 45% at y 78%, cubic rise to x 90%, y 22%, ember marker r 6 at the end with a 1 px plumb to the baseline; 3 faint parallel lines below (opacity 0.12 to 0.2) | none | HeroCentered |
| `coverage` | A 6 x 4 dot grid (4 px dots, `line`), with up to 6 dots filled `signal` at positions given by props, each labelled in `meta` | `points: { label ≤ 16, x 0-5, y 0-3 }[]` | StackingCards, SkillArea illustrations. Labels only; no counts |
| `horizon` | `HorizonField` (v1 geometry) | `marker`, `surface`, `size` | PageHeader, footer, hero frame, EmptyState |

- **HorizonField change.** New `surface="ink-hero"`: lines in paper at v1 opacities x 0.8, horizon line opacity 0.6, marker `signal` (ember on ink 5.34). Size `frame` = absolute fill of the bottom 45% of the hero frame. Remove nothing else.
- **A11y.** Meaningful variants (`pipeline`, `coverage`) render `role="img"` with an `aria-label` built from the labels ("Illustration: a requisition moves through intake, sourcing, screening, interviews, start. Current stage: screening."); decorative variants (`path`, `horizon`) are `aria-hidden`.
- **Motion.** `path` draws on load (M-3.2). `horizon` draws on load (v1). `pipeline` and `coverage` static.
- **Honesty.** Every schematic sits under a visible caption "Illustrative" unless it is purely decorative.

---

## H. Forms

### H1. FormField and controls: CHANGED `src/components/forms/FormField.tsx`, `src/components/forms/FormParts.tsx`

- Label `text-small 500` above (unchanged), optional marker unchanged, help `text-small text-soft`.
- Input / select / textarea: `h-13` (52 px), `rounded-md` (12 px), `px-4`, `bg-card`, `border border-input`, `text-body`. Hover border `soft`; focus border `foreground` + global ring (offset 2 px); invalid border `destructive` + message (v1). Textarea `min-h-40`. Select: native, `appearance-none`, chevron 16 px at right 16 px, an empty first option "Select…" (never preselect).
- Checkbox 20 px `rounded-xs`; radio 20 px round; both in 44 px rows.
- File input: `secondary` pill "Choose file" (replace `file:text-[0.9375rem]` with `file:text-ui`), filename in `meta`.
- Field gap `gap-y-6`; paired fields 2-up from `md`.

### H2. ContactForm and ApplicationForm: CHANGED

- Wrapped in a form card: `BoxedCard rounded-lg p-6 md:p-8 lg:p-10`. Submit: Button accent md, `w-full md:w-auto`. Under the submit: reassurance line `text-small text-soft` (≤ 120, confirmed promise only). Error summary, live region, focus management and success panel unchanged (v1 / `FormStatus`).
- ApplicationForm accepts `jobRef?` (hidden input + a read-only "Applying for: {title}" row in `meta` at the top).
- Beside ContactForm on wide pages: direct contact block with confirmed email and phone in `font-display text-title` (reference D), via FactRows `rows`.

### H3. FormStatus: UNCHANGED

---

## I. Unchanged components

`FeatureList`, `CapabilityList`, `Timeline`, `LegalBody`, `SplitStatement`, `Container`, `Grid`, `Wordmark`, `FormStatus`, `JsonLd`. They pick up v2 automatically through tokens (radius, eyebrow, ring). `SplitStatement` stays as the static alternative to `StatementPin` where the budget is spent.

---

## Index

| # | Component | Status | File |
|---|---|---|---|
| A1 | Button | CHANGED | `ui/button.tsx` |
| A2 | ArrowLink | CHANGED | `ui/arrow-link.tsx` |
| A3 | ArrowCircle | NEW | `ui/arrow-circle.tsx` |
| A4 | Badge, Chip | CHANGED | `ui/badge.tsx` |
| A5 | BoxedCard | CHANGED | `ui/card.tsx` |
| A6 | Eyebrow, IndexNumeral | CHANGED | `sections/Eyebrow.tsx` |
| A7 | Highlight | NEW | `sections/Highlight.tsx` |
| B1 | Reveal | CHANGED | `motion/Reveal.tsx` |
| B2 | RevealObserver | NEW | `motion/RevealObserver.tsx` |
| B3 | TextReveal | NEW | `motion/TextReveal.tsx` |
| C1 | SiteHeader, NavLinks (HeaderFrame deleted) | CHANGED | `layout/SiteHeader.tsx`, `layout/NavLinks.tsx` |
| C2 | MobileMenu | CHANGED | `layout/MobileMenu.tsx` |
| C3 | SiteFooter | CHANGED | `layout/SiteFooter.tsx` |
| C4 | Section | CHANGED | `layout/Section.tsx` |
| D1 | HeroFramed (+ PipelineCard) | CHANGED | `sections/Hero.tsx` → `sections/HeroFramed.tsx` |
| D2 | HeroCentered | NEW | `sections/HeroCentered.tsx` |
| D3 | PageHeader | CHANGED | `sections/PageHeader.tsx` |
| D4 | SectionHeading | CHANGED | `sections/SectionHeading.tsx` |
| E1 | AudienceDoors | NEW | `sections/AudienceDoors.tsx` |
| E2 | JobSearchBar | NEW | `jobs/JobSearchBar.tsx` |
| E3 | JobCard | CHANGED (moved) | `sections/JobList.tsx` → `jobs/JobCard.tsx` |
| E4 | JobList | CHANGED (moved) | `sections/JobList.tsx` → `jobs/JobList.tsx` |
| E5 | JobFilters | NEW | `jobs/JobFilters.tsx` |
| E6 | JobDetail, ApplyAside | NEW (2) | `jobs/JobDetail.tsx`, `jobs/ApplyAside.tsx` |
| E7 | StickyAsk | NEW | `sections/StickyAsk.tsx` |
| F1 | StatementPin | NEW | `sections/StatementPin.tsx` |
| F2 | StackingCards | NEW | `sections/StackingCards.tsx` |
| F3 | DarkBand | NEW | `sections/DarkBand.tsx` |
| F4 | CtaBand | CHANGED | `sections/CtaBand.tsx` |
| G1 | ServiceCard, ServiceGrid | CHANGED | `sections/ServiceGrid.tsx` |
| G2 | FactRows | CHANGED (renamed) | `sections/FactList.tsx` → `sections/FactRows.tsx` |
| G3 | RailSection | NEW | `sections/RailSection.tsx` |
| G4 | ProcessSteps | CHANGED | `sections/ProcessSteps.tsx` |
| G5 | IndustryGrid | NEW | `sections/IndustryGrid.tsx` |
| G6 | SkillAreaGrid | NEW | `sections/SkillAreaGrid.tsx` |
| G7 | FaqList (+ FaqSection) | CHANGED | `sections/FaqList.tsx` |
| G8 | Prose | CHANGED | `sections/Prose.tsx` |
| G9 | EmptyState | CHANGED | `sections/EmptyState.tsx` |
| G10 | Schematic | NEW | `sections/Schematic.tsx` |
| G10 | HorizonField, HorizonRule | CHANGED | `sections/Horizon.tsx` |
| H1 | FormField, FormParts | CHANGED | `forms/FormField.tsx`, `forms/FormParts.tsx` |
| H2 | ContactForm, ApplicationForm | CHANGED | `forms/ContactForm.tsx`, `forms/ApplicationForm.tsx` |

NEW (18): ArrowCircle, Highlight, RevealObserver, TextReveal, HeroCentered, AudienceDoors, JobSearchBar, JobFilters, JobDetail, ApplyAside, StickyAsk, StatementPin, StackingCards, DarkBand, RailSection, IndustryGrid, SkillAreaGrid, Schematic.
CHANGED (25): Button, ArrowLink, Badge/Chip, BoxedCard, Eyebrow, Reveal, SiteHeader+NavLinks, MobileMenu, SiteFooter, Section, HeroFramed, PageHeader, SectionHeading, JobCard, JobList, CtaBand, ServiceGrid, FactRows, ProcessSteps, FaqList, Prose, EmptyState, Horizon, FormField+FormParts, ContactForm+ApplicationForm.
