# Horizon Softech design system: "Ink & Horizon"

Owner: hs-cdo. Ticket: HS-009. Version 1.0, 2026-11-24. Status: proposed for Gate 2; the sponsor reviews on the running site (kickoff question 14 answer, 2026-11-24).

Implementation: `docs/design/tokens.css` is pasted as `src/app/globals.css` (HS-010). After that, `globals.css` is the only implementation and this file is the spec. Page layouts and components: `docs/design/pages.md`.

---

## 1. Direction

**Ink & Horizon.** Warm paper, near-black ink, an editorial serif for statements and a precise grotesk for everything functional, with one ember accent used only as a marker on a line. The site reads like a well-made engineering report from a firm that has nothing to prove with effects: wide margins, ruled sections, numbered items, and a single signature graphic, the horizon field, that gives the brand a face without photographs. It fits because a CIO judges credibility by restraint and finish, our proof is still thin, so typography and layout must carry the trust, and a serif-on-paper firm cannot be mistaken for the dark, violet, gradient "AI startup" crowd it competes against.

What it is not: not dark-mode-first, not gradient, not glass, not rounded-and-bubbly, not the August attempt (dark surface, #6528f7 violet, Inter). None of its tokens, fonts or layouts appear here.

### Theme ruling: light only for launch

Light theme only. Reasons: (1) enterprise buyers read long service pages on office monitors and print or PDF them for procurement, and dark text on paper reads and prints best; (2) a second theme doubles the contrast and visual QA surface for no buyer benefit at launch; (3) the dark look is what the competitors use, and owning paper is the differentiation. Ink is still used as a **section surface** (`.surface-ink`: CtaBand, footer) for rhythm. No `prefers-color-scheme` handling. Revisit after launch only if analytics show a reason.

---

## 2. Palette

Eleven working colors. The accent is **ember**, and it is a graphic color: markers, the signature graphic, underline decoration, index numerals (in its text-safe shade). It never fills a large area and never carries body copy.

| Token | Hex | Role |
|---|---|---|
| `paper` | `#F7F5F0` | Page background |
| `surface` | `#FFFFFF` | Boxed cards, inputs, popovers |
| `stone` | `#EEEBE4` | Alternate section background, hover fill |
| `ink` | `#10181F` | Primary text, primary button, ink bands |
| `ink-hover` | `#26313A` | Primary button hover |
| `ink-raised` | `#18222B` | Cards inside ink bands |
| `ink-soft` | `#36424C` | Secondary text, nav links, eyebrows |
| `ink-muted` | `#5A646D` | Meta, captions, placeholders, help text |
| `line` | `#DCD8CE` | Decorative rules, card borders (not relied on for meaning) |
| `line-strong` | `#8B867B` | Form control borders (UI component contrast) |
| `ink-line` | `#2C3640` | Rules on ink bands |
| `ink-text-muted` | `#A7B0B8` | Secondary text on ink |
| `ember` | `#C4461B` | Graphic accent on light surfaces |
| `ember-strong` | `#A13A12` | Accent text on light; focus ring on light |
| `ember-soft` | `#F6E6DC` | Accent badge fill, text selection |
| `ember-glow` | `#F2895A` | Accent text, marker and focus ring on ink |
| `success` / `success-soft` | `#1D6B44` / `#E6F1EB` | Form success |
| `error` / `error-soft` | `#B42318` / `#FBEAE8` | Form errors |

### Contrast (WCAG 2.x, computed)

Text pairs (need 4.5:1; 3:1 for text 24px+ or 18.66px bold):

| Foreground | on paper | on surface | on stone | on ember-soft |
|---|---|---|---|---|
| ink `#10181F` | 16.44 | 17.91 | 15.04 | 14.73 |
| ink-soft `#36424C` | 9.45 | 10.29 | 8.64 | 8.46 |
| ink-muted `#5A646D` | 5.54 | 6.04 | 5.07 | 4.97 |
| ember-strong `#A13A12` | 6.16 | 6.71 | 5.64 | 5.52 |
| success `#1D6B44` | 5.95 | 6.48 | 5.45 | n/a |
| error `#B42318` | 6.03 | 6.57 | 5.52 | n/a |
| ember `#C4461B` | 4.55 | 4.95 | **4.16 fail** | **4.07 fail** |

Rule from that last row: **`ember` is never text.** Accent text is always `ember-strong` on light and `ember-glow` on ink.

On ink `#10181F`: paper 16.44, ink-text-muted 8.14, ember-glow 7.25. On ink-raised `#18222B`: paper 14.80, ink-text-muted 7.33, ember-glow 6.53.
Buttons: paper on ink 16.44; paper on ink-hover 12.18; ink on paper (inverted on ink band) 16.44.
Status: error on error-soft 5.65; success on success-soft 5.60.

Non-text (need 3:1): `line-strong` input border on surface 3.62, on paper 3.33. Focus ring `ember-strong` on paper 6.16; `ember-glow` on ink 7.25. `ember` marker on paper 4.55, on stone 4.16, on ink 3.62. `line` (`#DCD8CE`, 1.31 on paper) is decorative only; nothing interactive is identified by it alone.

---

## 3. Typography

| Family | Source (`next/font/google`) | Variable | Use |
|---|---|---|---|
| **Newsreader** | `Newsreader`, variable weight, `axes: ["opsz"]`, styles normal + italic | `--font-newsreader` → `--font-display` | Display, h1, h2, pull statements, large numerals |
| **Instrument Sans** | `Instrument_Sans`, variable weight 400–700 | `--font-instrument-sans` → `--font-sans` | Body, UI, h3, h4, buttons, nav, forms |
| **IBM Plex Mono** | `IBM_Plex_Mono`, weights 400, 500, `preload: false` | `--font-plex-mono` → `--font-mono` | Eyebrows, index numerals, meta (dates, locations, "Last updated") |

All with `subsets: ["latin"]`, `display: "swap"`. Weights in use: Newsreader 400 (500 for the wordmark only; italic 400 for one emphasized phrase per page at most), Instrument Sans 400, 500, 600, Plex Mono 400, 500. Nothing else.

### Scale

Fluid sizes are exact at 375px and 1280px and clamp outside. Utility class = `text-<name>`.

| Name | Family | Size 375px → 1280px | Line height | Weight | Tracking | Notes |
|---|---|---|---|---|---|---|
| `display` | display | 44 → 88px (`clamp(2.75rem, 1.6rem + 4.9vw, 5.5rem)`) | 1.02 | 400 | -0.025em | Home hero h1 only. `max-w-[16ch]` |
| `h1` | display | 36 → 64px | 1.05 | 400 | -0.02em | Interior page h1. `max-w-[20ch]` |
| `h2` | display | 28 → 44px | 1.10 | 400 | -0.015em | Section headings. `max-w-[24ch]` |
| `h3` | sans | 20 → 24px | 1.25 | 600 | -0.01em | Card and step titles |
| `h4` | sans | 18px | 1.35 | 600 | -0.005em | Sub-items, FAQ questions |
| `lead` | sans | 18 → 21px | 1.55 | 400 | -0.005em | Intro paragraphs; `max-w-measure`; color `soft` |
| `body` | sans | 17px | 1.65 | 400 | 0 | Running text; `max-w-prose` |
| `small` | sans | 14px | 1.50 | 400 | 0 | Help text, footer links, legal meta |
| `eyebrow` | mono | 12px | 1.0 | 500 | 0.08em | UPPERCASE, color `soft`. Use `eyebrow` utility |
| `meta` | mono | 13px | 1.4 | 400 | 0.02em | Dates, locations, job type |

Rules: headings use `text-wrap: balance` (base styles). One `h1` per page. Never set display type in sans or body text in serif. Index numerals ("01") are `eyebrow`-sized mono in `signal-text`. Numbers in large stats (future proof band) use `display` face at `h1` size with `font-variant-numeric: lining-nums tabular-nums`.

---

## 4. Spacing, rhythm, layout

**Base unit:** 4px (Tailwind `--spacing: 0.25rem`). Permitted steps for component internals: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 (×4px). No other values.

**Named tokens**

| Token | Value | Use |
|---|---|---|
| `gutter` | 16px @375 → 40px @1280 | Page side padding (`px-gutter`) |
| `section` | 72px → 133px (max 136) | Default section `py-section` |
| `section-sm` | 56px → 89px (max 96) | Tight sections: CtaBand, PageHeader bottom, legal |
| `header` / `header-lg` | 64px / 72px | Header height below / from `lg` |

**Section rhythm (vertical, inside a section)**
- Eyebrow → heading: 16px (`mt-4`).
- Heading → lead: 20px (`mt-5`).
- Heading block → section content: 48px mobile, 64px from `lg` (`mt-12 lg:mt-16`).
- Between stacked items in a list (cards, steps): 40px mobile (`gap-y-10`), 56px from `lg` (`lg:gap-y-14`).
- Adjacent sections are separated by **either** a background change (paper → stone → paper, or ink) **or** a full-width `HorizonRule`, never both and never neither. Two stone sections never touch.

**Containers**

| Token | Max width | Use |
|---|---|---|
| `max-w-page` | 1280px + gutters | Every section |
| `max-w-narrow` | 896px | Forms, FAQ |
| `max-w-prose` | 672px | Body text columns, legal |
| `max-w-measure` | 576px | Lead paragraphs |

`Container` = `mx-auto w-full max-w-[calc(var(--container-page)+2*var(--spacing-gutter))] px-gutter`.

**Grid**

| Breakpoint | Columns | Column gap | Notes |
|---|---|---|---|
| base (<768) | 4 | 16px (`gap-x-4`) | 375px content width = 343px |
| `md` ≥768 | 8 | 24px (`md:gap-x-6`) | |
| `lg` ≥1024 | 12 | 32px (`lg:gap-x-8`) | |
| `xl` ≥1280 | 12 | 32px | Container caps at 1280 content |

Tailwind default breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). Designs are specified at 375, 768, 1280.

---

## 5. Radii, borders, shadows

**Radii:** `rounded-xs`/`sm` 2px (badges, checkboxes); `rounded-md` 4px (buttons, inputs, shadcn default `--radius`); `rounded-lg` 6px (boxed cards); `rounded-xl` 8px (dialogs, the largest allowed); `rounded-full` only for markers and status dots. No pill buttons.

**Borders:** 1px everywhere. Colors: `border` (line) for decoration; `input` (line-strong) for form controls; `ink` for hover/selected emphasis. 2px only for: the ember top bar on ServiceCard hover, the active nav underline.

**Shadows:** `shadow-lg` on dialogs only. `shadow-xs`, `shadow-sm` and `shadow-md` are defined so shadcn classes resolve quietly, but no Horizon component uses them: the header separates with a border, cards with rules. Nothing else casts a shadow.

---

## 6. Motion

Motion is punctuation. Only `transform` and `opacity` animate (color, border-color and text-decoration may *transition* on hover at 120ms; they never animate on scroll).

| Token | Value | Use |
|---|---|---|
| `--dur-instant` | 120ms | Hover color, border, underline thickness |
| `--dur-fast` | 200ms | Button arrow nudge, sheet fade, icon rotate |
| `--dur-base` | 320ms | ServiceCard ember bar |
| `--dur-slow` | 640ms | Scroll reveals |
| `--dur-draw` | 900ms | Horizon field lines |
| `ease-out` | `cubic-bezier(0.25, 1, 0.5, 1)` | Default for all entering and hover |
| `ease-in` | `cubic-bezier(0.5, 0, 0.75, 0)` | Exits only (sheet close) |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Mobile sheet open |

**What animates**
1. **Reveal** (one client component, `motion/react`): `opacity 0 → 1`, `y 12px → 0`, 640ms, ease-out, `whileInView`, `viewport={{ once: true, amount: 0.2 }}`. Lists stagger children by 60ms, capped at 6 children (later ones use the 6th delay).
2. **Horizon field draw** (CSS only, server rendered): see section 9.
3. **Hover**: button arrow `translateX(3px)`, 200ms; ServiceCard ember bar `scaleX(0 → 1)` from left, 320ms; card arrow `translateX(4px)`, 200ms.
4. **Mobile menu**: sheet opacity 0 → 1, 200ms ease-in-out; links `y 8px → 0` + opacity, 40ms stagger, 280ms each; close 160ms ease-in, no stagger.
5. **FAQ**: chevron rotates 0 → 180deg, 200ms. Panel opens instantly (no height animation).

**Never:** looping animation, parallax, scroll-jacking, counters that tick up, cursor followers, marquee, typewriter text, blur transitions.

**LCP rule:** the hero `h1`, lead and CTAs render with no entrance animation. Nothing above the fold starts at opacity 0 except the decorative horizon field.

**Reduced motion:** `Reveal` checks `useReducedMotion()` and renders children with no `initial` state. The CSS block in `tokens.css` collapses all keyframe animations to their end state. Hover transforms are disabled for elements marked `data-motion="transform"` (buttons, cards); color changes remain.

---

## 7. Focus

One global rule: `:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px }` (2px offset on inputs). `--ring` is `ember-strong` `#A13A12` on light (6.16:1 on paper) and `ember-glow` `#F2895A` on ink (7.25:1). The outline follows the element's radius. Nobody removes or restyles it per component. shadcn primitives ship `focus-visible:ring-*` classes: strip those so the global outline is the only ring. A visible "Skip to content" link is the first focusable element on every page.

---

## 8. Components

All sizes in px; Tailwind classes in brackets where helpful. Every interactive target is at least 44×44px on touch.

### Button (`src/components/ui/button.tsx`, restyled shadcn)

| Variant | Rest | Hover | Active | Disabled |
|---|---|---|---|---|
| `primary` | bg `primary` (ink), text `primary-foreground` (paper) | bg `primary-hover` | `translateY(1px)` | opacity 0.45, `cursor-not-allowed`, no hover |
| `secondary` | transparent, 1px border `input` (line-strong), text `foreground` | border `foreground`, bg `card` | `translateY(1px)` | same |
| `link` | no box, text `foreground`, 500, ember underline 1px offset 0.22em | underline 2px | none | ink-muted text |

On `.surface-ink` the same classes invert automatically (primary = paper on ink).

Sizes: `md` (default) height 48px, `px-5` (20px), text 15px/1 weight 500, tracking -0.005em, gap 8px. `sm` height 40px, `px-4`, text 14px (header CTA only). Radius `rounded-md` 4px. Optional trailing arrow: 16px, 1.5px stroke, `→` drawn as SVG, moves `translateX(3px)` on hover. Loading: arrow replaced by a 16px spinner (the only allowed loop, `animation: spin 800ms linear infinite`, removed under reduced motion and replaced by static text), label changes to the pending label, `aria-busy="true"`, `disabled`; width does not change (`min-w` set from the idle render).
Full-width on mobile when it is the only primary action in a form or CtaBand (`w-full md:w-auto`).

### Link

- Inline in text: inherits color, `text-decoration-color: var(--signal)` 1px, offset 0.22em; hover 2px. (Base styles handle it.)
- Navigational "arrow link" (`ArrowLink`): text 15px 500 `foreground`, trailing 16px arrow, no underline at rest, underline appears on hover (`decoration-signal`, 1px). Focus: global ring.
- External links: not used (standalone rule), except `mailto:` and `tel:`.

### Input, Textarea, Select, Checkbox, File

- Label: `text-small` 500 `foreground`, `mb-2`. Optional fields get " (optional)" in `muted-foreground`; required fields are the default and carry `required` + `aria-required`.
- Help text: `text-small` `muted-foreground`, `mt-2`, linked with `aria-describedby`.
- Input: height 48px, `px-3.5` (14px), bg `card` (white), 1px `border-input`, `rounded-md`, text 16px (prevents iOS zoom), placeholder `muted-foreground`. Hover: border `soft`. Focus: border `foreground` + global ring at 2px offset. Invalid (`aria-invalid="true"`): border `destructive`, message below `mt-2` `text-small` `destructive` with a 16px alert icon, `role` none (messages are announced through a single form-level `aria-live="polite"` region). Disabled: bg `muted`, text `muted-foreground`.
- Textarea: same, `min-h-40` (160px), `py-3`, `resize-y`.
- Select: native `<select>` with the input styling, `appearance-none`, 16px chevron at right 14px.
- Checkbox: 20px, `rounded-xs`, 1px `border-input`; checked bg `primary`, 12px check in `primary-foreground`. Label to the right, 12px gap, whole row clickable, 44px row height.
- File (résumé): a `secondary` button "Choose file" + filename in `meta` to the right; below, help "PDF or Word, up to 5 MB". Error states as inputs.
- Field spacing in forms: 24px between fields (`gap-y-6`); 2-column pairs (first/last name, email/phone) from `md`.

### Card

1. **ServiceCard (ruled, the default card).** No box. `border-t` 1px `border`, `pt-6`. Content: index numeral (`eyebrow`, `signal-text`, "01"), `mt-6` h3 title, `mt-3` body summary `soft` (max 3 lines at 1280, no clamp), `mt-6` ArrowLink "Explore" (visually), the whole card is one `<a>` (title is the accessible name; arrow text `aria-hidden`). Hover: a 2px ember bar overlays the top border, `scaleX(0→1)` origin left, 320ms ease-out; arrow `translateX(4px)`. Focus: global ring around the card with 3px offset.
2. **BoxedCard** (job listings, contact aside, form success panel). bg `card`, 1px `border`, `rounded-lg`, padding 24px mobile / 32px `lg`. If interactive: hover border `foreground` 120ms; no shadow, no lift.

### Badge

Height 24px, `px-2`, `rounded-xs`, `eyebrow` type (mono 12px uppercase, tracking 0.06em instead of 0.08). Variants: `neutral` bg `stone` text `ink-soft`; `accent` bg `ember-soft` text `ember-strong` (5.52:1); `outline` 1px `input` text `soft`; `success`, `error` on their soft fills. Badges label facts (job type, location, "Remote"); never decorative.

### Navigation

**Desktop (≥1024).** Sticky header, height 72px, bg `paper` solid (no blur, no transparency), `z-50`. Bottom border 1px: `transparent` at scroll 0, `border` after 8px scroll (120ms color transition, set by a tiny client hook toggling `data-scrolled`). Inside Container: wordmark left; nav right with links Services, About, Careers, Contact (gap 32px), then `primary sm` button "Book a consultation" 32px after the last link. Link: 15px 500 `soft`; hover `foreground`; current page (`aria-current="page"`, also for `/services/*`) text `foreground` with a 2px ember underline 6px below the text baseline box (pseudo-element, `scaleX(1)`; no animation on route change). No dropdown at launch: Services goes to the index.

**Mobile (<1024).** Height 64px. Wordmark left; right: "Menu" button, 44×44px min, label text "Menu" 15px 500 + 20px two-line icon (lines 16px wide, 6px apart), `aria-expanded`, `aria-controls`. Opens a full-screen sheet (shadcn `Sheet`/Radix Dialog, `side="top"`, full height): bg `paper`; top row repeats the header with a "Close" button in the same spot; then links stacked, each a row 64px tall with `border-b` 1px, mono index "01"–"04" in `signal-text` left, label in display face 32px/1.1; then `mt-10` full-width primary button "Book a consultation"; then email in `meta`. Focus trapped, Esc closes, scroll locked, focus returns to the Menu button. Motion per section 6.

**Wordmark (provisional).** 20×20 mark + "Horizon Softech" in Newsreader 500, 20px, tracking -0.01em, ink. Mark: a 20px horizontal line (1.5px, ink) at y=13 with an ember semicircle of radius 4 sitting on it at x=13 (`M9 13a4 4 0 0 1 8 0z`). Gap 10px. The wordmark is a placeholder until the sponsor confirms whether the existing Horizon Softech logo is kept (see decision D2).

---

## 9. Signature graphic: the Horizon Field

**Idea.** A flat sea seen from the shore: one crisp horizon line, and below it horizontal lines whose spacing grows geometrically toward the viewer, so the eye reads depth from lines alone. On the horizon sits a single ember marker with a thin plumb line dropping from it: "the point we are aiming at". The marker's position is meaningful (each service has its own position), so the graphic becomes a navigational identity, not decoration. It is pure inline SVG + two spans, under 1 KB, server-rendered, with CSS-only animation.

**Geometry** (`viewBox="0 0 1200 480"`, `preserveAspectRatio="none"`, every line `vector-effect="non-scaling-stroke"` so strokes stay 1px at any width):

| Line | y | stroke | opacity |
|---|---|---|---|
| Horizon | 160 | `currentColor` (ink), 1.25px | 0.85 |
| 1 | 165.0 | ink 1px | 0.12 |
| 2 | 171.5 | ink 1px | 0.136 |
| 3 | 179.9 | ink 1px | 0.152 |
| 4 | 190.9 | ink 1px | 0.168 |
| 5 | 205.2 | ink 1px | 0.184 |
| 6 | 223.8 | ink 1px | 0.20 |
| 7 | 247.9 | ink 1px | 0.216 |
| 8 | 279.3 | ink 1px | 0.232 |
| 9 | 320.1 | ink 1px | 0.248 |
| 10 | 373.1 | ink 1px | 0.264 |
| 11 | 442.0 | ink 1px | 0.28 |

(y = 160 + Σ 5·1.3ⁿ.) Each line spans x 0 → 1200. Nothing is drawn above the horizon: that space is whitespace for type.

**Marker.** An HTML `<span>` (not SVG, so it stays round under `preserveAspectRatio="none"`): 12px circle, `bg-signal`, `rounded-full`, absolutely positioned at `left: {marker}%`, `top: 33.333%` (160/480), `transform: translate(-50%, -50%)`. A 4px ring of the section background around it (`box-shadow: 0 0 0 4px var(--background)`) so it cuts the line cleanly.
**Plumb line.** `<span>` 1px wide, `bg-signal` at opacity 0.5, from the marker center (`top: 33.333%`) to the bottom (`bottom: 0`), same `left`.

**Marker positions** (`marker` prop, percent): Home 62; Services index 50; service detail n of 6 = n/7: 14.29, 28.57, 42.86, 57.14, 71.43, 85.71 (AI Strategy & Consulting = 1 ... Talent & Staffing = 6, order from `src/content/services.ts`); About 30; Careers 75; Contact 88; footer 96; 404 `null` (no marker, no plumb: the point is off the horizon). Legal pages do not use the field.

**Sizes** (container is full-bleed, `overflow-hidden`, `aria-hidden="true"`, `pointer-events-none`):
- `variant="hero"`: height 200px @375, 280px @768, 360px @1280 (`h-50 md:h-70 lg:h-90`).
- `variant="compact"`: height 120px, 160px, 200px (`h-30 md:h-40 lg:h-50`).
- On `.surface-ink` (footer): `currentColor` is paper; line opacities multiply by 0.8; marker uses `ember-glow` via `--signal`.

**Animation** (CSS, on first paint; ends in about 1.4s):
- Each line `animation: var(--animate-hf-draw)`, `transform-box: view-box`, `transform-origin: {marker × 12}px 0` (draws outward from the marker; 600px when marker is null), delay `80ms + i × 45ms` (horizon i = 0).
- Marker `var(--animate-hf-marker)`, delay 500ms. Plumb `var(--animate-hf-plumb)` with `transform-origin: top`, delay 700ms.
- Reduced motion: final state immediately (global CSS rule).

**HorizonRule** (the small sibling, section divider): full container width, 1px `border` line, with an optional 7px `signal` dot at `marker`% (`translate(-50%,-50%)`, 3px background ring). Static. Used between same-background sections and at the top of the footer.

---

## 10. Imagery and iconography

- No photographs at launch. No stock people, ever, presented as staff. Future client or team photography needs sponsor sign-off and real ownership.
- Icons: `lucide-react`, 16px or 20px, stroke 1.5, `currentColor`. Functional only (arrow, chevron, menu, close, alert, check, upload, mail, phone, map-pin). No decorative icon above section headings, no sparkle, no brain, no robot, no circuit.
- Client logos (when confirmed): single color `ink-soft` at opacity 1, height 28px, grayscale SVG only, in a ruled row. Not before confirmation.

---

## 11. Rulings log

| Date | Ruling | Reason |
|---|---|---|
| 2026-11-24 | Direction "Ink & Horizon": paper/ink, Newsreader + Instrument Sans + IBM Plex Mono, ember accent | Calm authority through typography; distinct from the August dark/violet/Inter look and from AI-startup styling; works with no proof imagery |
| 2026-11-24 | Light theme only; ink used as a section surface | Readability and print for procurement; halves QA; differentiation |
| 2026-11-24 | `ember` (#C4461B) is graphic-only; accent text uses `ember-strong` / `ember-glow` | `ember` fails 4.5:1 on stone and ember-soft |
| 2026-11-24 | Default Tailwind palette cleared (`--color-*: initial`) | Makes off-system colors fail at build time |
| 2026-11-24 | No dropdown navigation at launch | Six services fit an index page; avoids a client-side menu and its a11y surface |
| 2026-11-24 | Hero type never animates | Protects LCP under 2.5s |
