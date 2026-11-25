# Skin delta v2.1: "Bright" (supersedes direction.md, components.md, motion.md where they differ)

hs-cdo, 2026-11-25. Trigger: sponsor on the running site: "the design is still the same I want it to be like Kora". v2 kept paper, ink and serif; he reads that as v1. This delta changes the **skin** to reference A's family of look (bright white page, full-viewport soft colour field in a rounded frame, white pill nav, medium grotesque headlines in white, generous radius) while keeping every motion pattern, budget and component anatomy already built. Original work: our own artwork motif (a low sun on a horizon), our own accent (ember), our own type. No reference code, images, copy or colours.

`tokens.css` in this folder is updated in place and is still the complete, paste-ready `src/app/globals.css` (compile-checked with the repo's Tailwind v4). **No token name was removed.** Values changed; names added.

---

## 1. Type: one grotesque, serif retired

- **Ruling: Newsreader is retired entirely.** No serif anywhere, including numerals and the menu. Reason: the serif is the single strongest "editorial / paper" signal; one small use would keep the old reading alive.
- **Family: Instrument Sans for everything** (already loaded and preloaded). Set medium and tight it reads as a modern grotesque; one family removes a font request from the LCP path. `--font-display` now points at Instrument Sans, so every `font-display` class keeps working. Drop `axes: ["wdth"]` from `fonts.ts` (condensed labels retired).
- Scale (exact at 375 / 1280, clamp outside):

| Token | 375 → 1280 | Weight | Tracking | Line height | Use |
|---|---|---|---|---|---|
| `text-display` | 44 → 88 px | 500 | -0.045em | 1.02 | Hero h1 |
| `text-h1` | 38 → 64 | 500 | -0.04em | 1.04 | Page h1, CtaBand h2 |
| `text-h2` | 32 → 60 | 500 | -0.035em | 1.05 | Section h2 |
| `text-statement` | 30 → 56 | 500 | -0.03em | 1.12 | StatementPin |
| `text-numeral` | 56 → 112 | 400 | -0.05em | 0.9 | Step / card numerals |
| `text-title` | 22 → 30 | 500 | -0.025em | 1.15 | Card, door titles |
| `text-h3` | 20 → 24 | 500 (was 600) | -0.02em | 1.25 | Job, step titles |
| `text-h4` | 18 | 500 (was 600) | -0.01em | 1.35 | FAQ questions |
| `text-menu` | 28 | 500 | -0.03em | 1.1 | Mobile menu |
| `text-lead` | 18 → 21 | 400 | -0.01em | 1.5 | Leads |
| `text-body` | 17 | 400 | -0.005em (new) | 1.6 | Body |
| `eyebrow` | 14 | 500 | -0.005em | 1.3 | **Sentence case, no uppercase, no condensed** |
| `label` / `meta` | 14 | 600 / 500 | normal width | — | `font-stretch` removed |

## 2. Palette: white, cool, ember kept

| Token | Was | Now | Role |
|---|---|---|---|
| `paper` | #F7F5F0 | **#FFFFFF** | Page |
| `stone` ("mist") | #EEEBE4 | **#EEF2F6** | Large card fill on white, nav pill, hover fill |
| `ink` | #10181F | #0F1722 | Text, primary button, ink panels, footer |
| `ink-soft` / `ink-muted` | #36424C / #5A646D | #3A4554 / #5B6573 | Secondary / meta |
| `line` / `line-strong` | #DCD8CE / #8B867B | #E2E7EE / #7A8494 | Hairlines / control borders |
| `ember` / `ember-hover` | #F25A1D / #FF7A42 | #F25A1D / #FF7440 | Accent button fill (ink label) |
| `ember-strong` | #A13A12 | #A13A12 | Accent text < 24 px, focus ring on light |
| New `sky-deep`, `sky`, `sky-mid`, `sky-low`, `sky-floor` | — | #16304A, #2D5275, #3D6689, #24425F, #172C43 | Artwork only |
| New `haze`, `sun`, `sun-core` | — | #8FB0C9, #FF9466, #FFF1E4 | Artwork only, never text |

**Ember stays.** It is the sun in our artwork, it is warm against a cool field (the same complementary pop the reference gets from its accent, without borrowing its colour), and the engineers have already built against it. White on ember is 3.36 (fails), so **the label on ember is always ink**.

Semantic change: root `--card` is now **#EEF2F6** (mist cards, no border, on white). Inside a sky or ink surface use `.surface-paper` (new) to get light semantics back (floating hero card).

**Contrast (computed, WCAG 2.x):** ink/white 18.01 · ink/stone 16.01 · ink-soft/white 9.73 · ink-soft/stone 8.65 · ink-muted/white 5.91 · ink-muted/stone 5.25 · ink/ember 5.37 · ink/ember-hover 6.71 · ember-strong/white 6.71 · ember-strong/stone 5.97 · ember-strong/ember-soft 5.68 · ink/ember-mark 12.73 · white/ink 18.01 · ink-text-muted/ink 8.20 · ink-text-muted/ink-raised 7.30 · ember-glow/ink 7.29 · success/white 6.48 · error/white 6.57 · line-strong/white 3.78, /stone 3.36 (UI 3:1). **White over artwork:** static fallback `sky` 8.15; sky-mid raw 6.07; haze band raw 2.28 → with the 0.42 scrim **5.16**; worst composite in the md+ CTA zone 7.87. The sun disc under 0.42 scrim is 3.06, so **no text may ever sit on the sun**: §3 places it outside the text column, and trust chips carry their own dark fill.

## 3. Hero artwork "Low sun" (original, no photography)

A soft-focus colour field: deep sky at the top, a pale haze band at the horizon, an out-of-focus warm sun half-sunk on the horizon with a bloom and a reflection, and one near-sharp hairline: the horizon (our name, our old v1 motif, reborn). Built entirely in CSS as `.art-horizon` in `tokens.css` §4b.

- **Layers (top → bottom, md+):** sun disc `radial 9%×12% at 74% 63%` (#FFF1E4 → transparent); bloom `radial 30%×26% at 74% 64%` (sun 0.85 → ember 0.45 at 40% → 0 at 72%); reflection `radial 46%×10% at 74% 67%`; horizon hairline white 0.16 at 64%; haze band (#8FB0C9 0.75 peak at 64%, 52–76%); cool lift `radial 50%×45% at 92% 6%`; sky `linear 180deg #16304A 0, #2D5275 40%, #3D6689 60%, #24425F 72%, #172C43 100%`.
- **< 48rem:** same layers re-proportioned for a tall frame: sun at 78% 84%, horizon at 86%, so the sun sits behind the card and chips, below the text.
- **Scrim** (`::before`): < md uniform `rgb(8 16 26 / .42)`; md+ `90deg .46 → .42 at 38% → .12 at 66% → 0 at 82%` plus a foot `0deg .40 → 0 at 28%`.
- **Grain** (`::after`): 160 px inline SVG `feTurbulence` tile, white, opacity 0.08. Static.
- **Blur:** none at runtime. Gradients are inherently out of focus; nothing animates a filter.
- **Fallback:** `background-color: sky` (#2D5275, white 8.15). Reduced motion: identical static picture.
- **Cost:** about 2.5 KB of CSS, zero requests, one paint; grain tile rasterised once. LCP stays the h1 text.
- **Scroll scene (md+, tall):** unchanged pattern (M-3.1). Frame scales 1 → `--hero-open-scale` **1.1** (was 1.08; clears the 20 px inset and 40 px corners at 768×700). New dim layer: an empty `<div data-hero-dim>` as the **first child** of the frame, `rgb(8 16 26 / .45)`, opacity 0 → 1 over `--hero-dwell`. Content lift unchanged.

## 4. Hero layout (HeroFramed, primary variant)

`section[data-hero-frame].surface-sky.art-horizon.panel-frame` (inset `--spacing-frame` 10 → 20 px, radius `--radius-panel` 24 → 40 px), `h-[calc(100svh-2*var(--spacing-frame))]` md+, `min-h` below. HorizonField and PipelineCard are **removed from the hero**.

| | 1440 | 375 |
|---|---|---|
| Pill nav | Unchanged component; floats inside frame at top 28 px | top 18 px |
| h1 | `text-display` 88 px white, `max-w-[15ch]`, 2–3 lines, top = `--spacing-header-offset` + 3rem (≈ 160 px), left = Container | 44 px, 3–4 lines, top = offset + 1.5rem |
| Lead | `text-lead` white, `max-w-[30rem]`, mt-6 | mt-5 |
| Actions | mt-10: ButtonLink `accent` lg **"Hire talent"** + ArrowLink white **"Find a job"** (underline white) | Button w-full; link below, mt-3 |
| Trust row | `absolute bottom-12 left` (Container start): `eyebrow` white "How we engage" + 3 `.chip-on-art` | In flow after the card, mt-6, wraps |
| Floating card | `absolute bottom-12 right` (Container end), `w-[28rem]` | In flow after actions, mt-10, w-full |

- Both doors are in the first screen at every width (actions row; plus the pill at md+).
- **Trust row** = the three engagement models from content (e.g. Contract / Contract-to-hire / Direct hire), only if confirmed in `src/content`; fewer than 3 confirmed → render nothing. **No ticker** (loops are banned), no avatars, no logos, no ratings.
- **Floating card** (consultant deep path, no invented data): `.surface-paper rounded-xl shadow-lg p-2`. Inside: `px-5 pt-5 pb-4` eyebrow "For consultants" + `text-title` "Search open roles"; then `JobSearchBar compact` (h-14 pill, bg white, 1 px `input` border, keywords field + `accent` md "Search"); then a `border-t` row `px-5 py-3` with ArrowLink `text-small` "Submit your resume". No job titles, counts, people or numbers.
- Text never covers the right 30% at md+ (sun zone). h1 never in `[data-reveal]`; static on load.

## 5. Components in the new skin

| Component | Change |
|---|---|
| Cards (BoxedCard, JobCard, EmptyState, ApplyAside) | `rounded-lg` (24 px), `bg-card` (mist), **no border** at rest (`border border-transparent`), hover `border-foreground` 120 ms. No shadow |
| ServiceCard, StackingCards | `rounded-panel` (24 → 40), `bg-card` mist, no border; StackingCards: all mist, still one deck |
| AudienceDoors full | Unchanged: ink door + ember door, `rounded-panel` (now 24 → 40) |
| Buttons | Unchanged anatomy and motion. `accent` = ember / ink label everywhere incl. sky. `secondary` on light: 1 px `input` border. On sky, the second action is an ArrowLink, not a bordered button |
| Inputs | h 52, `rounded-md` 14 px, bg white, 1 px `input` (#7A8494, 3.78). Focus ring unchanged |
| Header pill | Unchanged (white, `border-line`, shadow after 48 px). Reads on sky and white |
| Mobile menu | `rounded-xl` 32 px; links now sans via token |
| Footer | `surface-ink` becomes a **framed panel**: `panel-frame mb-(--spacing-frame) rounded-panel` (all four corners). HorizonField removed |
| DarkBand | **Kept**, ink, one per page |
| CtaBand | Default surface **`sky`** (`surface-sky art-horizon`, static scrim, no dim). `ink` allowed. **Ember CtaBand retired**: ember surface = consultant door only |
| StatementPin | New `surface="sky"`: stage content wrapped in `div.panel-frame.surface-sky.art-horizon[data-dim="static"]` (`h-[calc(100svh-2*var(--spacing-frame))]`, first child `<div data-hero-dim>`), words white |
| PageHeader | `HorizonField compact` replaced by optional `art` strip: `div[aria-hidden].mt-10.lg:mt-14.h-40.md:h-56.rounded-panel.art-horizon` |
| Section | `surface` prop gains `sky` → `panel-frame surface-sky art-horizon` |
| Highlight | White sections only; `trigger="load"` in the hero h1 is retired |
| Eyebrow | Sentence case via token; ember dot kept |
| Curtain | `[data-curtain]` corners now 0 (plain white sheet); panels inside carry radius |

## 6. Section rhythm on white (home)

Hero (sky) → curtain: StatementPin (sky, pinned) → AudienceDoors (ink + ember) → services StackingCards (mist on white) → process (white) → DarkBand (ink) → FAQ (white) → CtaBand (sky) → footer (ink, framed). Colour returns at least every second screen. Every coloured block is a framed panel (10 → 20 px inset, 24 → 40 px radius); never a full-bleed band. Section spacing unchanged (`--spacing-section` 72 → 136).

## 7. Unchanged: do not redo

All motion patterns M-3.1 to M-3.13, durations, easings, staggers, budgets (motion.md §6), the reveal mechanism, RevealObserver, TextReveal, StatementPin and StackingCards mechanics, the pill header behaviour, StickyAsk, JobSearchBar anatomy, forms, every component's props and DOM anatomy except the edits in §4–5, and all a11y rules.

## 8. Engineer changelist (priority order)

1. Paste `docs/design/v2/tokens.css` into `src/app/globals.css` (whole file).
2. `src/lib/fonts.ts`: delete Newsreader; drop `axes: ["wdth"]`; `fontVariables` = Instrument Sans only.
3. HeroFramed: frame classes → `surface-sky art-horizon panel-frame`; add `<div data-hero-dim />` as first child; remove HorizonField + PipelineCard; h1/lead white per §4.
4. HeroFramed actions → `accent` "Hire talent" + white ArrowLink "Find a job"; add trust row (`.chip-on-art`, content-driven) and the floating search card (`surface-paper`, JobSearchBar compact).
5. Section: add `surface="sky"`; CtaBand default → sky; remove the ember CtaBand variant.
6. StatementPin: add `surface="sky"` wrapper per §5; use it on home directly under the hero.
7. Cards: remove resting borders on mist cards (`border-transparent`); ServiceCard/StackingCards → `rounded-panel`.
8. SiteFooter → framed ink panel, all corners rounded, HorizonField removed.
9. PageHeader: swap HorizonField compact for the `art` strip.
10. Grep and remove leftovers: `font-stretch`, `uppercase` on eyebrows, `trigger="load"` in hero h1, any hard-coded #F7F5F0.
