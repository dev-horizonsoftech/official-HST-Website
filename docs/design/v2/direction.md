# Design direction v2: "Framed Signal"

Owner: hs-cdo. Ticket: HS-026 part 1 (system only; page layouts are part 2, after the new sitemap). Version 2.0, 2026-11-24. Supersedes the direction, palette, type, radius and motion sections of `docs/design/design-system.md` (v1). v1 sections still in force are listed in section 6.

Files: `tokens.css` (paste-ready `src/app/globals.css`), `motion.md`, `components.md`, `build-plan.md`.

---

## 1. Direction

Horizon Softech now presents as a prime vendor placing IT consultants with U.S. enterprise clients, with two front doors: employers who need talent and consultants who need work. v1 ("Ink & Horizon") read as a quiet advisory practice: right for credibility, too still for a national staffing brand. **Framed Signal** keeps v1's paper, ink and serif, so the site stays precise and unmistakably ours, and adds what a prime vendor needs: scale, pace and a clear path for each audience. Large serif headlines at up to 96 px, ink panels framed in from the page edge that open on scroll, a vivid ember used as a *fill* for the action that matters, two doors that are visible on every page, and job search treated as a first-class tool rather than a careers footnote. Proof is still thin, so the system carries credibility through structure: ruled fact rows, numbered process steps, real job listings, and schematics instead of photographs.

What it is not: not the August attempt (dark surface, violet, Inter); not the staffing-industry default of corporate blue, stock handshakes and headset photos; not an AI startup (no gradients, glow, glass, sparkles or robots); not any of the four references (patterns and timings taken, no code, copy, imagery, fonts or colours).

**Why a serif for a staffing brand.** The national staffing brands all use a sans and blue. A serif headline on warm paper is the fastest way to be recognised as a different firm, and three of the four references the sponsor chose set their claims in a serif. Energy comes from size, weight 500, ember fills and motion, not from changing the face.

---

## 2. Palette: neutrals kept, accent shifted

| Token | v1 | v2 | Change and role |
|---|---|---|---|
| `paper` | `#F7F5F0` | `#F7F5F0` | Kept. Page |
| `surface` | `#FFFFFF` | `#FFFFFF` | Kept. Cards, inputs, header pill, menu panel |
| `stone` | `#EEEBE4` | `#EEEBE4` | Kept. Quiet panels, nav current pill, hover fills. No longer a full-bleed section band |
| `ink` | `#10181F` | `#10181F` | Kept. Text, primary button, hero frame, DarkBand, footer |
| `ink-hover` | `#26313A` | `#26313A` | Kept |
| `ink-raised` | `#18222B` | `#18222B` | Kept. Cards on ink |
| `ink-soft` | `#36424C` | `#36424C` | Kept. Secondary text |
| `ink-muted` | `#5A646D` | `#5A646D` | Kept. Meta, help, placeholders |
| `line` | `#DCD8CE` | `#DCD8CE` | Kept. Decorative hairlines |
| `line-strong` | `#8B867B` | `#8B867B` | Kept. Control borders |
| `ink-line` | `#2C3640` | `#2C3640` | Kept |
| `ink-text-muted` | `#A7B0B8` | `#A7B0B8` | Kept |
| **`ember`** | `#C4461B` | **`#F25A1D`** | **Shifted.** Brighter, fill-capable. Accent button, consultant door, markers, numerals 24 px and up. Text placed on it is always ink |
| **`ember-hover`** | n/a | **`#FF7A42`** | **New.** Accent button hover |
| `ember-strong` | `#A13A12` | `#A13A12` | Kept. Accent text under 24 px on light; focus ring on light |
| `ember-soft` | `#F6E6DC` | `#F6E6DC` | Kept. Badge fill, selection |
| **`ember-mark`** | n/a | **`#FFC9AB`** | **New.** Highlight background (one phrase per page) |
| `ember-glow` | `#F2895A` | `#F2895A` | Kept. Accent text and focus ring on ink |
| `success`, `success-soft`, `error`, `error-soft` | | unchanged | Kept |

Ember rules, replacing v1's "ember is never text":

1. Ember is a **fill**. Ink text on ember passes (5.34:1). Paper or white on ember never (3.08:1, 3.36:1).
2. Ember as **text** only at 24 px and above on paper or white (large-text 3:1; it measures 3.08 and 3.36). Never on stone (2.82). Under 24 px, accent text is `ember-strong` on light and `ember-glow` on ink.
3. One ember **surface** per page (the consultant door or an ember CtaBand). Accent buttons are not surfaces; at most one accent button per viewport.

### Contrast, every text pair (WCAG 2.x, computed)

Text needs 4.5:1; large text (24 px+, or 18.66 px bold+) needs 3:1.

| Foreground → background | Ratio | Use | Result |
|---|---|---|---|
| ink on paper | 16.44 | Body, headings | Pass |
| ink on surface | 17.91 | Cards, inputs | Pass |
| ink on stone | 15.04 | Quiet panels, nav pill | Pass |
| ink on ember | 5.34 | Accent button label, consultant door text | Pass |
| ink on ember-hover | 6.92 | Accent button hover | Pass |
| ink on ember-mark | 12.11 | Highlight | Pass |
| ink on ember-soft | 14.73 | (selection) | Pass |
| ink-soft on paper / surface / stone | 9.45 / 10.29 / 8.64 | Secondary text | Pass |
| ink-muted on paper / surface / stone | 5.54 / 6.04 / 5.07 | Meta, help text | Pass |
| ink-muted on ember-soft | 4.97 | (not used; allowed) | Pass |
| ember-strong on paper / surface / stone | 6.16 / 6.71 / 5.64 | Accent text < 24 px, index numerals | Pass |
| ember-strong on ember-soft | 5.52 | Accent badge ("New") | Pass |
| ember on paper | 3.08 | Numerals and display text 24 px+ only | Pass (large) |
| ember on surface | 3.36 | Same | Pass (large) |
| ember on stone | 2.82 | Never | **Fail: banned** |
| paper on ember / white on ember | 3.08 / 3.36 | Never | **Fail: banned** |
| paper on ink | 16.44 | Hero, DarkBand, footer text | Pass |
| paper on ink-hover | 12.18 | Primary button hover | Pass |
| paper on ink-raised | 14.80 | Cards on ink | Pass |
| ink-text-muted on ink / ink-raised | 8.14 / 7.33 | Secondary text on ink | Pass |
| ember-glow on ink / ink-raised | 7.25 / 6.53 | Accent text on ink | Pass |
| ember on ink | 5.34 | Numerals on ink (any size), markers | Pass |
| ink on paper (primary button inverted on ink) | 16.44 | Primary button on ink | Pass |
| error on paper / surface / error-soft | 6.03 / 6.57 / 5.65 | Field errors, error box | Pass |
| success on paper / surface / success-soft | 5.95 / 6.48 / 5.60 | Success panel | Pass |

Non-text (3:1): `line-strong` control border on surface 3.62, on paper 3.33 (search bar, inputs, checkboxes). Focus ring `ember-strong` on paper 6.16, surface 6.71, stone 5.64; `ember-glow` on ink 7.25; ink ring on ember 5.34. Ember marker on paper 3.08, on ink 5.34, on ink-raised 4.80. `line` (1.31) and `ink-line` (1.46) are decorative only; nothing is identified by them alone. The accent button is identified by its ink label, not its fill boundary (fill vs paper 3.08 passes regardless).

---

## 3. Typography: same faces, one family retired, bolder scale

| Family | Status | Source | Role |
|---|---|---|---|
| **Newsreader** | Kept, weight raised 400 → 500 | `next/font/google` `Newsreader`, variable, `axes: ["opsz"]`, normal only (italic dropped) | Display, h1, h2, card titles (`title`), statement (400), numerals (400), mobile menu links |
| **Instrument Sans** | Kept, width axis added | `Instrument_Sans`, variable wght 400–700, `axes: ["wdth"]` (75–100) | Body, UI, h3, h4, buttons, job data; at `font-stretch: 75%` for `eyebrow`, `label`, `meta` |
| IBM Plex Mono | **Retired** | n/a | Its jobs (eyebrows, numerals, dates) move to condensed Instrument Sans. Two families, one fewer request, and the condensed cut reads as a printed report's labels (reference C) rather than code |

Fallback: if `axes: ["wdth"]` fails at build, keep IBM Plex Mono for `eyebrow`/`label`/`meta` exactly as v1 and report it to hs-cdo. Do not substitute another family.

### Scale (exact at 375 px and 1280 px)

| Token | Face | 375 → 1280 | Line height | Weight | Tracking | Use |
|---|---|---|---|---|---|---|
| `display` | serif | 44 → 96 | 1.00 | 500 | -0.03em | HeroFramed and HeroCentered h1; `max-w-[14ch]` |
| `h1` | serif | 38 → 68 | 1.04 | 500 | -0.025em | Page h1, job title h1; `max-w-[20ch]` |
| `h2` | serif | 30 → 52 | 1.06 | 500 | -0.02em | Section h2; `max-w-[22ch]` |
| `statement` | serif | 30 → 60 | 1.12 | 400 | -0.02em | StatementPin; `max-w-[24ch]` |
| `numeral` | serif | 56 → 112 | 0.90 | 400 | -0.04em | ProcessSteps, StackingCards numerals; tabular lining |
| `title` | serif | 22 → 30 | 1.15 | 500 | -0.015em | ServiceCard, AudienceDoors, IndustryGrid titles |
| `h3` | sans | 20 → 24 | 1.25 | 600 | -0.01em | Job card titles, step titles |
| `h4` | sans | 18 | 1.35 | 600 | -0.005em | FAQ questions |
| `menu` | serif | 28 | 1.10 | 500 | -0.015em | Mobile menu links (replaces `text-[2rem]`) |
| `lead` | sans | 18 → 21 | 1.55 | 400 | -0.005em | Leads |
| `body` | sans | 17 | 1.65 | 400 | 0 | Running text |
| `ui` | sans | 15 | 1.20 | 500 | -0.005em | Buttons, nav, arrow links (replaces every `text-[0.9375rem]`) |
| `small` | sans | 14 | 1.50 | 400 | 0 | Help, footer links |
| `label` | sans condensed 75% | 14 | 1.30 | 600 | 0.005em | FactRows labels, filter group names (normal case) |
| `eyebrow` | sans condensed 75% | 13 | 1.00 | 600 | 0.06em | UPPERCASE section labels, badges |
| `meta` | sans condensed 75% | 14 | 1.40 | 500 | 0.01em | Dates, job IDs, locations; tabular nums |

Rules: one `h1` per page. Serif for claims (h1, h2, titles, statement); sans for anything a visitor reads to act (job data, forms, buttons, body). No italics. Arbitrary sizes (`text-[…]`) are banned in components; every size is a token.

---

## 4. Shape, depth and layout

- **Radii, v1 → v2:** buttons 4 px → pill (`radius-full`); inputs 4 → 12 px (`md`); cards 6 → 16 px (`lg`); dialogs 8 → 24 px (`xl`); new `radius-panel` 20 → 32 px for framed panels. The pill and the framed panel are the two recurring shapes; together with the horizon line they make a page recognisable without the logo.
- **Framed panel** (`panel-frame` utility): inset `--spacing-frame` (8 → 16 px) from the viewport edge, `--radius-panel`, overflow clip. Used by the hero frame, DarkBand, CtaBand and AudienceDoors. The footer is the one full-bleed surface, rounded on top.
- **Shadows:** only floating objects: header pill after scroll (`shadow-float`), StickyAsk bar (`shadow-float`), the hero pipeline card, menu panel and dialogs (`shadow-lg`). Cards stay flat.
- **Grid, gutters, containers:** v1 grid kept (4 / 8 / 12 columns, gaps 16 / 24 / 32, gutter 16 → 40, page 1280). Prose container narrowed 672 → 640 px (about 68 characters at 17 px).
- **Header offset:** the header becomes a floating pill, so page content starts at `--spacing-header-offset` (96 px at 375, 108 px at 1280) via `pt-under-header` on `main`; `HeroFramed` cancels it so its frame starts at the viewport top.

---

## 5. What carries over and what is retired

**Carries over:** paper, ink and stone neutrals and their text colours; `ember-strong`, `ember-soft`, `ember-glow`, status colours; Newsreader and Instrument Sans; the Horizon Field signature (now drawn in paper lines inside the hero frame, in page headers and in the footer); the HorizonRule divider; one global focus ring (`2px solid var(--ring)`, offset 3 px); skip link; default Tailwind palette cleared; light theme only; no photographs, no stock people, no client logos, no statistics or testimonials until confirmed; native `details` FAQ; `FormStatus` error and live-region design; the confirm-gated content model (`confirmed()`); hero text never animates in.

**Retired:** IBM Plex Mono; ember `#C4461B`; near-square radii (2 to 8 px); full-bleed stone section bands (`surface="stone"` sections become panels); the sticky full-width header and `HeaderFrame.tsx` scroll listener; the v1 `Reveal` client component with SSR `opacity: 0`; ruled list-row ServiceCard with the 2 px ember top bar; `max-w-[16ch]` display hero with a field underneath as the only hero; the v1 ban on all scroll-linked motion (replaced by the budget in `motion.md` section 6); arbitrary `text-[…]` sizes.

---

## 6. v1 sections still in force

`design-system.md` sections 7 (focus), 9 (Horizon Field geometry and marker positions, with the colour change in `components.md`), 10 (imagery and iconography: lucide icons 16/20 px stroke 1.5, functional only) and the form field behaviour in section 8 except the radii and sizes changed here.

---

## 7. Rulings log (v2)

| Date | Ruling | Reason |
|---|---|---|
| 2026-11-24 | Direction "Framed Signal" replaces "Ink & Horizon" | Prime-vendor repositioning needs pace, scale and two doors; v1's neutrals and serif stay for recognisability and distinction |
| 2026-11-24 | Ember shifted `#C4461B` → `#F25A1D` and becomes a fill colour with ink text | A national staffing brand needs an energetic action colour; orange is unclaimed among staffing brands (blue, green, teal) and ink on it passes 5.34:1 |
| 2026-11-24 | Serif display kept, weight 500 | Distinction from all-sans competitors; matches three of four chosen references |
| 2026-11-24 | IBM Plex Mono retired; labels in condensed Instrument Sans | Two families maximum; report-label voice; one fewer font request |
| 2026-11-24 | Pill buttons and header; 32 px framed panels | Reference A's frame language as our recurring shape; reads modern and energetic without effects |
| 2026-11-24 | Scroll-linked effects are CSS scroll-driven only; unsupported browsers get the static layout | Zero JS cost, compositor-run, no-JS safe; Firefox and older Safari lose only the opening, not content |
| 2026-11-24 | Reveal re-built as server markup plus one global observer | Content visible without JS; LCP protected; fewer client components |
| 2026-11-24 | Header is a floating pill that never hides | The two doors must be one tap away on every page |
| 2026-11-24 | Job search, job list and job detail are still (no reveals, no scroll effects) | Task surfaces: speed and focus over choreography |
