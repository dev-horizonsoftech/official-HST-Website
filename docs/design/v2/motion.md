# Motion system v2

Owner: hs-cdo. Ticket: HS-026 part 1. Version 2.0, 2026-11-24. Tokens: `docs/design/v2/tokens.css` (sections 2, 5, 6, 7, 8). Components that use each pattern: `components.md`.

Motion is punctuation with a pulse. v1 allowed only reveals and hover. v2 adopts the scroll choreography of reference A (framed hero that opens, curtain, pinned statement, stacking cards), the load-time line draw of reference B, and the quiet block reveal of reference C, under a hard budget (section 6) and four laws:

1. **Transform and opacity only.** Two exceptions, both one-off, small-area and under 1.2 s: `stroke-dashoffset` for the self-drawing line (one SVG path, about 1,200 x 360 px) and `background-size` for the Highlight wipe (one phrase). Both are paint-only, run once, and are static under reduced motion. No `filter`, no `backdrop-filter`, no `clip-path`, no width or height animation anywhere. The framed hero "opens" by scale, not clip-path (reasoning in 3.1).
2. **Content never depends on JavaScript to be visible.** Server HTML is the final state. Hiding happens only after the client has marked what is already on screen (section 2).
3. **The h1 never animates in.** LCP is the h1 or the hero frame; both paint at full opacity and scale 1 in the first frame. The hero h1 may fade out on scroll (user-initiated), never in on load.
4. **Reduced motion is a first-class layout, not a degraded one.** Every pattern below states its reduced-motion result. Under `prefers-reduced-motion: reduce`: no pinning, no scroll-linked transforms, no reveals, no load draws; hover keeps colour changes only.

Implementation stance: **CSS first.** Enter reveals are CSS transitions switched by one tiny client observer. Every scroll-linked effect is a CSS scroll-driven animation (`animation-timeline`) behind `@supports`, so it costs zero JavaScript and runs on the compositor. Browsers without scroll-driven animations (Firefox today, Safari before 26) get the complete static layout; pinning and the curtain still work there because they are plain `position: sticky`. `motion/react` is used only for interaction-driven state (mobile menu, filter sheet, StickyAsk bar) through `LazyMotion` + `domAnimation` and `m.*` components to keep the bundle near 15 KB gzipped. No Lenis or any smooth-scroll library. No loops, no marquee, no count-up, no cursor followers, no parallax on decorative layers.

---

## 1. Tokens (from `tokens.css`)

| Token | Value | Use |
|---|---|---|
| `--dur-instant` | 120 ms | Colour, border, underline, press |
| `--dur-fast` | 200 ms | Arrow nudge, icon rotate, FAQ content fade |
| `--dur-base` | 320 ms | Label roll, arrow-circle rotate, card hover inversion, StickyAsk bar |
| `--dur-panel` | 280 ms | Mobile menu panel, filter sheet |
| `--dur-reveal` | 700 ms | Block reveal; each word of a word reveal |
| `--dur-card` | 640 ms | Card entrance (spring) |
| `--dur-draw` | 1,200 ms | Self-drawing line; Highlight wipe uses half (600 ms) |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, draws. 35% at 8%, 90% at 37% of duration, no overshoot |
| `--ease-snap` | `cubic-bezier(0.25, 1, 0.5, 1)` | Hover, press, menu open |
| `--ease-in` | `cubic-bezier(0.5, 0, 0.75, 0)` | Exits only |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Filter sheet slide |
| `--ease-spring` | `linear(...)` 21 stops | Card entrance: damping 0.8, peak 1.5% overshoot at 60%, settled at 100% |
| `linear` | n/a | Every scroll-linked animation (scroll is the easing) |
| `--stagger-word` | 30 ms | Per word, capped at word 12 (later words share the 12th delay) |
| `--stagger-item` | 80 ms | Per card or row, capped at item 6 |
| `--stagger-menu` | 40 ms | Mobile menu links |
| `--reveal-y` | 16 px | Block reveal travel |
| `--reveal-y-card` / `--reveal-scale-card` | 24 px / 0.97 | Card entrance |
| `--reveal-y-word` | 0.35 em | Word reveal travel (scales with type) |
| `--hero-dwell` | 40 svh | Scroll spent opening the hero frame |
| `--hero-open-scale` | 1.08 | Smallest scale that pushes the 8 to 16 px inset and 20 to 32 px rounded corners past every viewport edge from 375 px up (needed: 1.074 at 390x844, 1.049 at 1440x900) |
| `--hero-lift` | -18 svh | Hero content travel while it fades |
| `--track-statement` / `-sm` | 200 svh / 170 svh | StatementPin track (pinned travel 100 / 70 svh) |
| `--panel-rise-scale` | 0.96 | DarkBand, CtaBand entering |
| `--media-grow-scale` | 0.92 | HeroCentered media panel at rest |
| `--stack-peek` | 16 px | StackingCards vertical offset per card |

`src/lib/motion.ts` mirrors the durations and easings in seconds for the three `motion/react` components: `duration = { instant: 0.12, fast: 0.2, base: 0.32, panel: 0.28, reveal: 0.7, card: 0.64, draw: 1.2 }`, `ease = { out: [0.16, 1, 0.3, 1], snap: [0.25, 1, 0.5, 1], in: [0.5, 0, 0.75, 0], inOut: [0.65, 0, 0.35, 1] }`, `stagger = { word: 0.03, item: 0.08, menu: 0.04 }`. Delete `reveal` and `staggerDelay` from it once `Reveal` no longer imports them.

---

## 2. The reveal mechanism (fixes "Reveal renders opacity:0 in server HTML")

**Problem in v1.** `Reveal` is a client component using `initial="hidden"`, so server HTML ships `opacity:0`. With JS off, slow, or failed, content is invisible; Lighthouse and crawlers see blank bands.

**v2 mechanism.**

- `Reveal` becomes a **server component** that renders plain elements with data attributes. Same props as today (`as`, `delay`, `stagger`, `className`, `itemClassName`), so no call site changes. It emits:
  - single: `<div data-reveal="up" style="--d:{delay*1000}">`
  - stagger: `<ul data-reveal="group" style="--d:…">` with each child wrapped in `<li data-reveal-item style="--i:{index}">`
- `TextReveal` (server) splits a heading into words: `<h2><span class="sr-only">{text}</span><span aria-hidden="true" data-reveal="words">{words.map((w,i) => <span data-word style="--w:{i}">{w}</span>)}</span></h2>`, with a literal space between word spans.
- `RevealObserver` is the **only client piece**: one component rendered once in `src/app/layout.tsx`, under 1.5 KB. On mount and on every `usePathname()` change, in `useLayoutEffect`:
  1. `document.querySelectorAll('[data-reveal]:not([data-revealed])')`.
  2. Every element with `getBoundingClientRect().top < innerHeight * 0.9` gets `data-revealed` immediately (it is already visible; it never animates).
  3. Every other element is passed to one shared `IntersectionObserver` (`rootMargin: "0px 0px -12% 0px"`, `threshold: 0`). On intersect: set `data-revealed`, `unobserve`.
  4. Set `document.documentElement.dataset.revealReady = ""` (once).
- CSS (tokens section 5) hides only `html[data-reveal-ready] [data-reveal]:not([data-revealed])`, inside `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`. The transition lives on the revealed state, so hiding below-the-fold content is instant and unseen, and revealing animates.

| Condition | Result |
|---|---|
| JS disabled, or fails before hydration | Never `data-reveal-ready`: everything visible. Correct |
| Browser without `@media (scripting)` | Rules never match: everything visible, no reveal. Acceptable |
| Reduced motion | Rules never match: everything visible |
| Content in the first viewport on load | Marked revealed before ready: never hidden, never animates. LCP untouched |
| Client-side navigation | Ready is already set, so new below-fold content is hidden on render and revealed by the observer; content in the first viewport of the new page may play its reveal once (page headers carry no `data-reveal`, so the h1 is never affected) |
| Scroll back up | Nothing replays. Reveals are once |

Rule: no nested groups (`data-reveal="group"` inside another group). No `data-reveal` on anything in a hero, a header, a page header, a form, a job list, or a sticky aside.

---

## 3. Patterns adopted

Format for each: **Purpose · Trigger · Properties from → to · Duration / delay / stagger · Easing · Reduced motion · No JS · Mobile · Implementation.**

### 3.1 Framed hero that opens to full bleed (`HeroFramed`)

- **Purpose.** The brand's first impression: an ink frame inset from the page that opens to the edges as you begin to scroll, then a paper sheet slides over it. Reference A's signature, built from transform only, with the headline visible from the first frame.
- **Trigger.** Scroll-linked to root scroll position, 0 px to `--hero-dwell` (40 svh).
- **Structure.** `div[data-hero-track]` contains `div[data-hero-stage]` (sticky, 100 svh) holding `div[data-hero-frame]` (ink panel, inset `--spacing-frame`, radius `--radius-panel`) with `div[data-hero-content]` inside, then `div[data-hero-dwell]` (40 svh), then the next section passed as `children` and rendered with `data-curtain`.
- **Properties.**

| Element | Scroll range | From → to |
|---|---|---|
| Frame | 0 → 40 svh | `scale(1)` → `scale(1.08)`, origin centre. At 1.08 the inset and the rounded corners have left the viewport: the frame is full bleed |
| Content (h1, lead, actions, pipeline card) | 0 → 34 svh (0.85 x dwell) | opacity 1 → 0, `translateY(0)` → `translateY(-18svh)`. Content leaves at about 1.5x scroll speed |
| Horizon lines inside the frame | none | Static on scroll. They draw once on load (`hf-draw`, v1 timings) |
| Curtain section | 40 svh → 140 svh | Not animated: opaque paper with top corners `--radius-panel`, `z-index: 1`, slides over the still-pinned frame by plain scrolling |

- **Duration / easing.** Scroll is the duration; `linear` mapping.
- **Load.** Nothing in the hero animates in. The horizon lines in the frame draw (CSS, 80 ms + 45 ms per line, 900 ms each, marker at 500 ms). The h1, lead, buttons and card paint at full opacity in the first frame.
- **Reduced motion.** No sticky, no dwell, no scale, no lift; the frame is a static ink panel followed by the next section. Horizon lines appear drawn.
- **No JS.** Identical to the JS case: the scene is pure CSS.
- **Unsupported browsers** (no `animation-timeline`). Stage is still sticky and the curtain still covers it; dwell is 0, frame does not scale, content does not lift.
- **Mobile.** Pinning, dwell and opening apply only at `min-width: 48rem` and `min-height: 43.75rem` (768 x 700). Below that the hero is a static framed panel (`min-height: 100svh` minus insets), the pipeline card sits below the actions inside the frame, and the page scrolls normally. Reason: at 375 x 667 the hero content does not fit 100 svh, and a sticky stage taller than the viewport hides its own bottom.
- **Why not clip-path.** `clip-path: inset(16px round 32px)` → `inset(0 round 0)` expresses the idea literally but repaints a full-viewport layer per frame when scroll-driven in Safari and is not guaranteed composited in Chrome for scroll timelines. Scale is composited everywhere; the 8% content scale is invisible because content is fading out.
- **Implementation.** Pure CSS in tokens section 7 (`[data-hero-*]`, `[data-curtain]`). Server component. Verify: at scroll 0 `getComputedStyle(frame).transform` is `matrix(1, 0, 0, 1, 0, 0)`; at scroll = 0.4 x innerHeight it is `matrix(1.08, …)`; the viewport's four corner pixels are ink.

### 3.2 Self-drawing line (`HeroCentered`, `Schematic variant="path"`)

- **Purpose.** Reference B's line that draws itself on load: a horizon that runs flat, then lifts into an arc and ends at an ember marker ("from search to start").
- **Trigger.** Page load, once.
- **Properties.** Path `stroke-dashoffset` 1 → 0 (`pathLength="1"`, `stroke-dasharray: 1`). Marker circle opacity 0 → 1 and `scale(0.4)` → `scale(1)`.
- **Timing.** Path 1,200 ms, delay 200 ms, `--ease-out`. Marker 400 ms, delay 1,200 ms, `--ease-spring`.
- **Reduced motion / No JS.** Drawn and visible (CSS animation collapsed; animation is CSS so no JS needed).
- **Mobile.** Same; the SVG is 100% wide, `preserveAspectRatio="xMidYMid meet"`, height 160 px at 375, 280 px at 1280.
- **Implementation.** CSS (`[data-draw]`, `[data-draw-marker]`). Server component. The path never sits behind body text: it occupies its own band between the actions and the media panel.

### 3.3 Highlight wipe (`Highlight`)

- **Purpose.** Reference C's highlighter, as the one marked phrase per page; the wipe draws the eye once.
- **Trigger.** `data-mark="load"` in a hero (CSS animation on load), or `data-mark="reveal"` inside a `[data-reveal]` block (plays when the block is revealed).
- **Properties.** `background-size` 0% 100% → 100% 100%, left to right, `box-decoration-break: clone` so each wrapped line wipes simultaneously. Text is ink at full opacity throughout (the h1 text is never delayed).
- **Timing.** 600 ms, delay 300 ms (load) or 250 ms after reveal, `--ease-out`.
- **Reduced motion / No JS.** Fully marked, static.
- **Mobile.** Same.
- **Implementation.** CSS only.

### 3.4 Block reveal on enter

- **Purpose.** Reference C's quiet arrival for paragraphs, leads, fact rows, rail content, FAQ blocks, panels' inner content.
- **Trigger.** Enters viewport (12% inset from the bottom), once.
- **Properties.** opacity 0 → 1, `translateY(16px)` → 0.
- **Timing.** 700 ms, `--ease-out`. Optional `delay` prop in seconds (default 0; a lead under a word-revealed h2 uses 0.12).
- **Reduced motion / No JS.** Visible, static.
- **Mobile.** Same.
- **Implementation.** `Reveal` (server) + `RevealObserver` (client, global). Section 2.

### 3.5 Word reveal on enter (section h2)

- **Purpose.** Reference A's dominant text reveal, without blur and without per-character spans.
- **Trigger.** Enters viewport, once.
- **Properties.** Per word: opacity 0 → 1, `translateY(0.35em)` → 0.
- **Timing.** 700 ms per word, stagger 30 ms, capped at word 12 (an 8-word h2 completes in 910 ms; 90% visible at about 470 ms). `--ease-out`.
- **Where.** Section `h2` only, at most 4 per page. Never the h1, never body text, never on job, form or legal pages.
- **Reduced motion / No JS.** Visible, static.
- **Accessibility.** The real string is in an `sr-only` span; the split words are `aria-hidden`. The heading's accessible name is one clean string.
- **Mobile.** Same.
- **Implementation.** `TextReveal` (server) + `RevealObserver`.

### 3.6 Card entrance stagger

- **Purpose.** Gives every grid an order: ServiceCard grids, AudienceDoors, IndustryGrid, SkillAreaGrid, ProcessSteps rows, FactRows strip.
- **Trigger.** The group (the `ul`) enters viewport, once.
- **Properties.** Per item: opacity 0 → 1 (384 ms, `--ease-out`), `translateY(24px) scale(0.97)` → `translateY(0) scale(1)` (640 ms, `--ease-spring`).
- **Stagger.** 80 ms per item, capped at item 6 (items 7+ share the 6th delay, 400 ms).
- **Reduced motion / No JS.** Visible, static.
- **Mobile.** Same values. In a one-column stack the group trigger fires once for the whole list; items below the fold have already finished when reached, which is intended (no per-item observers).
- **Implementation.** `Reveal stagger` (server) + `RevealObserver`.

### 3.7 Pinned statement with scroll-linked word reveal (`StatementPin`)

- **Purpose.** One sentence the visitor must read, written across the screen as they scroll. Reference A 3.2, capped at one viewport of pinned travel.
- **Trigger.** Scroll progress through the track's `contain` range (0% = stage pins, 100% = stage releases).
- **Structure.** `section[data-statement-track]` (200 svh; 170 svh below 768) > `div[data-statement-stage]` (sticky, 100 svh, content centred) > `h2` with `sr-only` full text + `aria-hidden` span of `span[data-word][data-statement-word]` each with `--i` (index) and `--n` (word count).
- **Properties.** Each word opacity 0.2 → 1. Word i runs from `contain (i/n x 60%)` to `contain (i/n x 60% + 15%)`. The last 25% of the range is dwell with the whole sentence lit. Reversible on scroll up (scroll-linked by nature).
- **Easing.** `linear`.
- **Reduced motion.** No track height, no sticky: the stage is a normal section with `py-section`, all words at opacity 1.
- **No JS.** Identical (pure CSS).
- **Unsupported browsers.** Same as reduced motion: static, fully lit.
- **Mobile.** Kept: track 170 svh, 70 svh of travel. Statement at `--text-statement` 30 px.
- **Contrast note.** 0.2 opacity is a transient state of a scroll interaction; the resting states (before the pin is reached on load, and after) are not at risk because the final state is 1 and all non-supporting contexts show 1.
- **Implementation.** Pure CSS (tokens section 7). Server component.

### 3.8 Sticky stacking cards (`StackingCards`)

- **Purpose.** Three to five substantial items (for example, engagement models or how a placement runs) each get a full card that pins and is covered by the next. Reference A 3.6.
- **Trigger.** Plain scroll.
- **Properties.** None animated. Each `article[data-stack-card]` is `position: sticky; top: calc(var(--spacing-header-offset) + var(--i) * 16px)`; later cards cover earlier ones, each sitting 16 px lower so the stack shows its edges.
- **Sizing.** Card height `clamp(28rem, 70svh, 40rem)` (448 to 640 px); gap 24 px. No extra scroll travel is added: the stack costs only the cards' own height.
- **Reduced motion.** Normal flow, not sticky.
- **No JS.** Identical.
- **Mobile.** Below 1024 px wide or 700 px tall: normal flow, cards `min-height: auto`.
- **Implementation.** Pure CSS. Server component.

### 3.9 Section hand-offs

| Hand-off | What happens | Implementation |
|---|---|---|
| HeroFramed → next section | Curtain: opaque paper sheet with rounded top corners slides over the pinned ink frame | 3.1 |
| Paper → DarkBand (ink panel) | Panel scales 0.96 → 1 as it enters (`view()` timeline, `entry 0%` → `entry 80%`); its h2 word-reveals; inner content block-reveals | `[data-rise]` CSS + reveals |
| DarkBand → paper | Plain scroll. The next section's h2 word-reveals. Nothing on the band animates out | none |
| Paper → CtaBand (ink or ember panel) | Same rise as DarkBand | `[data-rise]` |
| CtaBand → Footer | Plain scroll. Footer is full-bleed ink with top corners `--radius-panel`; the paper gap (`pb-section`) between the inset CtaBand and the footer keeps them separate objects | none |
| HeroCentered → next section | Media panel grows 0.92 → 1 between `entry 0%` and `cover 50%` of its own view timeline; then plain scroll | `[data-media-grow]` |
| Any → StatementPin | Stage pins; words light; stage releases into the next section | 3.7 |

Rules: one ink surface never touches another ink surface (hero frame, DarkBand, ink CtaBand, footer all separated by paper of at least `--spacing-section-sm`). Exception: CtaBand → Footer separated by `pb-section`.

Reduced motion / unsupported: no rise, no grow; panels are static.

### 3.10 Header behaviour on scroll (`SiteHeader` pill)

- Fixed floating pill. It **never hides, never shrinks, never changes colour**: the two doors ("Hire talent", "Find a job") stay in reach on every page at every scroll position, which fixes "the call to action scrolls away".
- Shadow layer (`::after` with `--shadow-float`) fades opacity 0 → 1 over the first 48 px of root scroll (CSS scroll timeline). Unsupported browsers: no shadow; the pill's 1 px `line` border separates it.
- Reduced motion: shadow shown at full opacity (the reduced-motion block collapses the animation to its end state). This is a static style, not motion.
- No JS involved. `HeaderFrame.tsx` (the scroll listener) is deleted.

### 3.11 Mobile menu (`MobileMenu`)

- Trigger: Menu button press. Radix Dialog.
- Open: backdrop ink at opacity 0 → 0.4, 200 ms. Panel opacity 0 → 1, `translateY(-8px) scale(0.98)` → 0 / 1, origin top centre, 280 ms `--ease-snap`. Links and door buttons: opacity 0 → 1, `translateY(8px)` → 0, 280 ms, stagger 40 ms from 80 ms.
- Close: panel opacity 1 → 0 and scale 1 → 0.98, 160 ms `--ease-in`; no stagger.
- Reduced motion: opacity only, 120 ms, no stagger.
- No JS: the Menu button is a `<button>` that needs JS; provide `<noscript>` fallback: the pill renders a "Menu" link to `/#site-nav` and the footer carries the full nav with `id="site-nav"`.
- Implementation: `motion/react` `m.div` + `AnimatePresence` under `LazyMotion features={domAnimation}`. Client component (exists).

### 3.12 StickyAsk bar (mobile)

- Trigger: the page's ask sentinel (end of the page header) leaves the viewport → show; the page's CtaBand or the footer enters → hide.
- Properties: `translateY(100%)` → 0 and opacity 0 → 1, 320 ms `--ease-snap`; hide 200 ms `--ease-in`.
- Reduced motion: opacity only, 120 ms.
- No JS: the bar is not rendered (it is a progressive add-on; the page header and CtaBand carry the same action).
- Implementation: client component, one `IntersectionObserver` with two targets; `m.div` for the transition; sets `data-visible` for the `scroll-padding-bottom` rule.

### 3.13 Hover, focus and press micro-interactions

All hover effects also apply on `:focus-visible` for the same element. Elements with transforms carry `data-motion="transform"` so the reduced-motion rule strips transform transitions.

| Element | Hover / focus-visible | Press (`:active`) | Timing |
|---|---|---|---|
| Button `accent`, `primary` | Fill colour change; trailing arrow `translateX(3px)`; **label roll** on `accent` only: label `translateY(0)` → `translateY(-110%)` while an `aria-hidden` duplicate comes from `translateY(110%)` → 0, inside an `overflow: clip` span | `scale(0.98)` | Fill 120 ms `--ease-snap`; arrow 200 ms; roll 320 ms `--ease-snap`; press 120 ms |
| Button `secondary`, `ghost` | Border → foreground, fill `card` / `stone`; arrow `translateX(3px)` | `scale(0.98)` | 120 / 200 ms |
| ArrowLink | Underline appears (`signal`, 1 px, offset 0.22 em); arrow `translateX(3px)` | none | 120 / 200 ms |
| Arrow circle (ServiceCard, AudienceDoors compact, SkillArea tile) | Circle fill → `signal`, arrow rotates -45° → 0° | none | 320 ms `--ease-snap` |
| ServiceCard | Background `card` → `ink`, text → paper, numeral → `ember-glow`; arrow circle as above | none | 320 ms colour transitions (hover colour is allowed; nothing moves) |
| JobCard | Border `line` → `foreground`; arrow `translateX(4px)`; title underline (`signal`) | none | 120 / 200 ms |
| AudienceDoors panel | No panel movement. Its buttons behave as buttons | none | n/a |
| Nav link (pill) | `stone` pill fades in behind label (opacity 0 → 1 on a pseudo-element) | none | 120 ms |
| Chip / filter toggle | Border → foreground; checked state fills `ink` with paper label | `scale(0.97)` | 120 ms |
| FAQ item | Plus icon rotates 0° → 45° (becomes ×) on open; answer opacity 0 → 1 | none | 200 ms; no height animation |

Reduced motion: colour and border changes stay; arrow nudge, rotate, roll and press scale are removed.

---

## 4. Patterns rejected (do not build)

Blur in text reveals; per-character splitting; delayed hero intro (thumbnail grow, h1 held invisible); full-viewport backdrop blur; smooth-scroll libraries; marquee or logo ticker; number count-up; hover-only disclosure; width or height animation (accordion, chart bars, menu); tilted glass card; footer circle flood; before/after comparison state change (needs proof content we do not have); hide-on-scroll header; looping spinners while idle (the submit spinner exists only while `aria-busy`).

---

## 5. Page rhythm rules

1. **One idea per section, one shape per section.** Shapes: framed hero, centred hero, page header, statement pin, card grid, stacking cards, rail section, sticky-intro steps, fact rows, dark band, audience doors, FAQ split, CTA panel, job list. **Never repeat a shape in adjacent sections.** A home page uses at least five different shapes.
2. **Surfaces.** Paper is the page. Colour arrives only as inset framed panels (`panel-frame`): hero frame (ink), DarkBand (ink), CtaBand (ink or ember), consultant door (ember), and the footer (ink, full-bleed, rounded top). Per page: at most one DarkBand, one CtaBand, one ember surface. Two ink surfaces never touch.
3. **Spacing.** Sections carry `pb-section` (bottom only) so a section hidden for an unconfirmed fact leaves no double gap. `main` carries `pt-under-header` (the pill's offset); `HeroFramed` cancels it to start at the top. Panels carry their own `py-section` inside.
4. **The ask appears at least three times on long pages:** header pill (always), the page's StickyAsk (aside or bar) on pages taller than 3 viewports, and the CtaBand at the end.
5. **Highlight once per page.** One `Highlight` per page, ideally in the h1 or the StatementPin, at most 4 words.
6. **First substance within 1.5 viewports.** On every page the first proof-bearing content (doors, jobs, services, facts) starts no later than 1.5 x viewport height of scroll at 1280 x 800.
7. **Task surfaces are still.** Job search, job list, job detail, forms and legal pages have no scroll-linked effects and no reveals. They get hover and press only. Visitors there are working, not browsing.

---

## 6. Motion budget

| Page type | Scroll-linked scenes | Pinned travel (max) | Word reveals | Card groups | Load draws | Allowed |
|---|---|---|---|---|---|---|
| Home | HeroFramed + 1 StatementPin + 1 StackingCards | 140 svh (40 hero + 100 statement) | 4 | 4 | Horizon lines in hero | Panel rise x2 |
| Audience landing (employers, consultants) | HeroFramed **or** HeroCentered, + StatementPin **or** StackingCards (not both) | 100 svh | 3 | 3 | 1 line draw (HeroCentered) | Panel rise x2 |
| Solutions index / detail, About | 0 or 1 (StatementPin or StackingCards) | 100 svh | 3 | 3 | Horizon lines in PageHeader | Panel rise x2 |
| Jobs search, job detail, apply | 0 | 0 | 0 | 0 | 0 | Hover, press, StickyAsk bar |
| Contact, legal, 404 | 0 | 0 | 0 (contact: 1) | 0 | Horizon lines (404, contact) | Hover, press |

Hard limits for every page: no more than 2 pinned scenes; no more than 150 svh of pinned travel; zero continuous animations; zero JavaScript for scroll effects; client JS for motion under 20 KB gzipped (RevealObserver plus whichever of MobileMenu, StickyAsk and JobFilters the page renders). Lighthouse mobile performance stays at 90 or above with every scene enabled; if a scene costs more than 3 points it is cut, not tuned.

---

## 7. Verification checklist (hs-qa, per page)

1. JS disabled: every heading, paragraph, card and form visible; hero static; statement fully lit.
2. `prefers-reduced-motion: reduce` emulated: no sticky stage, no scale, nothing moves on scroll or load; hover changes colour only.
3. Firefox: hero curtain works, no opening; statement static and lit; nothing broken.
4. 375 x 667 and 390 x 844: no horizontal scroll (scroll width equals viewport); hero not pinned; StackingCards in flow.
5. 1280 x 800: frame corners are ink at 40 svh of scroll; curtain covers the frame by 140 svh.
6. LCP element is the h1 or hero frame, painted in the first frame at opacity 1; LCP under 2.5 s on Lighthouse mobile.
7. The h1 is never inside a `[data-reveal]`. `document.querySelectorAll('h1 [data-word]').length === 0`.
8. Screen reader: each split heading is announced once as a whole sentence.
