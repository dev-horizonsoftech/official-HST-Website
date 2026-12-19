# Design direction v3: Night and Paper

hs-cdo, 2026-12-14. Status: **direction approved by hs-cdo; tokens proposed, not yet in `src/app/globals.css`.** No token moves before the sponsor approves the first screen and the current tree (HS-050, HS-051, HS-053) is committed.

This document supersedes `docs/design/v2/kora-replica.md`, `docs/design/v2/hero-ruling.md` and the v2 palette as the look of the site. Still in force: `docs/design/v2/logo.md` (the First light mark), the motion laws in `docs/design/v2/motion.md` where this file does not override them, and every product and copy document.

## 0. The decision

Sponsor, 2026-12-14, verbatim: "I dont like the current theme and hero of the horizon website we need to go the new theme from the website I shared with you."

The reference is the public demo of a commercial AI-agency template (inventory: `/private/tmp/claude-501/s/807341942825/scratchpad/armory/inventory.md`, ids H1-H11, S1-S18, P1-P8). We take its **visual family**: near-black and light-grey sections, one sans at weight 400 with tight tracking, a mono for small labels, square buttons with an icon block, a four-column hairline grid, and a hero with the headline at the bottom left and an index on the centre line. We take **none of its assets**: no video, images, icons, illustrations, copy, code or fonts as identity. Rule 9 holds: no logos, statistics, ratings or badges we cannot prove.

The feeling stays **calm authority**. The new look carries it through darkness, restraint and precision. The page has a single source of colour, and that is the mark.

**Amendment, the same day.** After seeing the study, the sponsor wrote, verbatim: "nope I dont approve. I want you to do everything possible to grab the same animation inthat reference hero in our website." That is final, and it changes two things:
- **The video.** The drawn scene is replaced by the reference's own video, filter, mask, grain and load choreography, its moving strip and its button motion. The measured source for every number is `.gstack/browse-reports/2026-12-14-armory-template/hero-motion-spec.md`.
- **The motion law.** The no-loop and no-marquee law in motion.md is lifted **for the Home hero only**.

**What still holds.** The layout, the type ruling, the content, the two filled doors and the other study corrections all stand.

**Licence.** The video is treated like the reference photographs under the sponsor's sample ruling (kora-replica.md §4a). It is hot-linked behind `useReferenceImages`, nothing goes into the repo, and it is never published without a licence.

The sponsor's earlier lesson applies here: "the design is still the same" is the failure to avoid. Cream, ink-on-cream, green pills, 40px radii, glass cards and the framed photo hero are all retired. If someone puts the v2 page beside this one, they should not recognise it.

## 1. Palette (proposed tokens)

**In globals.css since 2026-12-14 (additive, HS-057), under these names**, because v2 already owns `--color-paper`, `--color-ink`, `--color-white` and `--color-hairline`:

| Name below | Token as added |
|---|---|
| night, night-2, night-3 | `--color-night`, `--color-night-2`, `--color-night-3` |
| white | `--color-on-night` |
| on-night roles | `--color-on-night-2`, `--color-on-night-3`, `--color-night-line`, and `--color-night-hairline` (0.06, measured) |
| paper, paper-2, ink | `--color-mist`, `--color-mist-2`, `--color-on-mist` |
| paper text and lines | `--color-on-mist-2`, `--color-mist-hairline` (0.10) |
| label font | `--font-label` (Geist Mono) |

The mirror is in `docs/design/v3/tokens.css`. The semantic `data-theme` roles and the danger pair arrive with the first restyle ticket that needs them.

Primitives:

| Token | Value | Use |
|---|---|---|
| `--color-night` | `#060606` | Dark section surface, page default |
| `--color-night-2` | `#0B0B0B` | Raised dark: cards, menu statement panel |
| `--color-night-3` | `#141414` | Dark inputs, hovered rows, active tab |
| `--color-paper` | `#EDEDEA` | Light section surface (slightly warm; not the reference's grey) |
| `--color-paper-2` | `#E2E2DE` | Raised light: cards, active tab on light |
| `--color-ink` | `#0D0D0D` | Text on paper; button fill on paper |
| `--color-white` | `#FFFFFF` | Text on night; button fill on night |
| `--color-hairline` | `rgb(128 128 128 / 0.14)` | The grid lines, on both themes (reads about #171717 on night, #D9D9D6 on paper) |
| `--color-danger-night` / `--color-danger-paper` | `#FF6B5A` / `#B3261E` | Form errors only |
| `--color-logo-glow`, `-lime`, `-mid`, `-deep` | unchanged from logo.md | The mark only. The only colour on the page |

Semantic roles are set per section by `data-theme="night"` or `data-theme="paper"`, and components only ever use these:

| Role | night | paper |
|---|---|---|
| `--surface` | night | paper |
| `--surface-raised` | night-2 | paper-2 |
| `--fg` | white | ink |
| `--fg-2` (secondary text, labels) | `rgb(255 255 255 / 0.68)` | `rgb(13 13 13 / 0.64)` |
| `--fg-3` (decorative only, never resting text) | `rgb(255 255 255 / 0.30)` | `rgb(13 13 13 / 0.30)` |
| `--line` (row dividers, outlines) | `rgb(255 255 255 / 0.14)` | `rgb(13 13 13 / 0.14)` |
| `--focus` | white | ink |

Contrast: `--fg-2` measures about 9:1 on night and 5.5:1 on paper. `--fg-3` is reserved for the unfilled state of the scroll statement and for decoration; it never carries text at rest. **Retired:** `#5DC39B` as a UI accent, cream `#F5F5E9`, `#FFFFFA`, `#FCFCFA`, the glass tokens, and every 40/30/20/15px radius. `--radius` is 0 everywhere, except that circles stay circles.

## 2. Type

**Ruling: Manrope (variable) for everything, plus Geist Mono for labels. Inter is not adopted.**

- **Why not Inter:** it is the default grotesque of a thousand templates and sits too close to the reference's own face, so it would make us read as the template. Manrope is already the wordmark's face, which keeps the wordmark and the page as one hand, and it costs no new font request.
- **Why the change still shows:** weight 400 at 100px with -0.03em tracking, on night, with mono labels, looks nothing like v2's weight-585 `ss01` headings on cream.
- **Retired:** the `ss01` and `liga 0` features and the 585 axis.
- **Geist Mono** is used at 400 for labels only, never for body text or headings.
- **Loading.** In `src/lib/fonts.ts`, use `next/font/google`, the same way Manrope is loaded:
  - `Geist_Mono({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-geist-mono" })`, exported as `geistMono`.
  - `fontVariables` becomes `` `${manrope.variable} ${geistMono.variable}` ``, so `layout.tsx` does not change.
  - Components use the `--font-label` token (`font-label` in Tailwind).
  - The existing `--font-mono` alias to Manrope stays untouched until v2 retires.
  - No other weights, and no CDN link.

| Token | Desktop (1440) | Phone (390) | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `--text-display` | 100/100 | 44/46 | 400 | -0.03em | Home h1 only |
| `--text-h1` | 72/76 | 40/44 | 400 | -0.03em | Inner-page h1 |
| `--text-h2` | 52/56 | 34/38 | 400 | -0.03em | Section headings |
| `--text-statement` | 40/46 | 30/35 | 400 | -0.03em | Scroll statement, menu statement (44/48) |
| `--text-index` | 34/41 | 23/28 | 400 | -0.03em | Hero index, large list rows |
| `--text-h3` | 24/30 | 20/26 | 400 | -0.02em | Card and row titles |
| `--text-lead` | 16/27 | 16/26 | 400 | 0 | Hero lead and section blurbs (the study's weight 300 is rejected as too thin on night) |
| `--text-body` | 15/24 | 15/24 | 400 | 0 | Running text |
| `--text-ui` | 14/20 | 13/20 | 500 | 0.01em | Buttons, menu links, tabs |
| `--text-label` | 11/16 Geist Mono | 11/16 | 400 | 0.08em, uppercase | Section labels, engagement-model row, metadata |

The 768 sizes interpolate with `clamp()` between the phone and desktop values.

## 3. Grid and hairlines

- **Four columns.** At 1024 and up there are lines at 25%, 50% and 75% of the viewport. At 768 there is one line at 50%. Under 768 there are no lines, and the content is a single column.
- **Margins:** `--space-margin` is 40px at 1024 and up, 24px at 768, and 20px under 768. (The study's 40px on phone is too wide; it starves the buttons.)
- **Snapping.** Every block's left edge lands on 0 (plus the margin), 25%, 50% or 75%. Text that starts on a line starts exactly on it. With the 12-column `Grid.tsx`, this means spans and offsets in multiples of 3.
- **How the lines are drawn.** One fixed, decorative, `aria-hidden` layer drawn in `--color-hairline`, which reads on both themes, so no per-section swap is needed. It sits under the header and menu and above section surfaces. It is never animated.

## 4. Buttons, labels, links

- **Button.** A square 200 x 40 block with a 40 x 36 icon block inset 2px, holding our own arrow (a 16px stroke-1.5 north-east arrow, drawn by us). Label is `--text-ui`.
  - Filled: `--fg` fill, `--surface` label.
  - Mirrored: the icon block sits on the right.
  - Hover and `:focus-visible` behave the same: the fill drops to transparent with an inset 1px `--fg` outline, the icon block travels to the other end (156px on a 200 button) on the measured spring (`motion/react`, `type: "spring", bounce: 0.2, duration: 0.4`: 85% at 0.13s, about 2px of overshoot, settled by 0.4s), and the label shifts 42px the other way on the same spring. Colour transitions take 350ms. The behaviour is identical on `:focus-visible`.
  - Pressed: `scale(0.98)` for 120ms.
  - Under reduced motion the colours still swap, but the icon block does not travel.
  - Phone: width is `calc((100vw - 2*--space-margin - 8px)/2)` (171px at 390, 163px at 375).
- **The two doors carry equal weight.** "Request talent" is filled with the icon on the left. "Find jobs" is filled with the icon on the right, as a mirrored pair. The study's filled-plus-outlined pair is rejected because it ranks employers above job seekers.
- **Section label.** Our 18 x 9 horizon-arc glyph (a line with a half arc on it), then `--text-label` in `--fg-2`, with 10px between them. This replaces the reference's hatch mark. It goes above every section h2, with 24px between the label and the h2.
- **Text links.** Underline drawn from the left: a 1px `currentColor` background-size from 0 to 100% over 450ms, on hover and on focus-visible.
- **Menu and footer links** carry a trailing 13px ↗ that nudges 2px up and right on hover.
- **Focus.** A 2px `--focus` outline with a 4px offset on everything. On buttons the offset is 3px.

## 5. Home hero

Theme: night. Height `100svh`, minimum 640px at desktop.

### 1440 x 900
| Element | Position and size |
|---|---|
| Header row | Height 78. Logo at x=40, mark box 28, name 20px (logo.md). Menu icon at the right edge (44 x 44 hit area, two 32px lines, 1.5px, 9px apart) |
| Index (`nav aria-label="Primary"`) | x = 50%, top 44. Four links, `--text-index`, rows 41 high with 20 between them: Hire Talent, Find Jobs, Solutions, Company. They underline on hover and focus. The navigation is the hero's index, and this is the memorable device |
| Moving strip | Window 360 x 51 at x = 50%, top 307, with the edges faded by a 40px mask on each side. Items are 51 high, auto width, 48px gaps. Each is one engagement-model name set as a wordmark ("Contract", "Contract-to-hire", "Direct hire"): Manrope 500, 20/24, tracking -0.02em, sentence case, `--color-on-night`, vertically centred (ruling 2026-12-14 after the HS-057 check; the 11px mono label was too weak to read as the reference's strip). On phone: 18/22 with 40px gaps. It moves left at 25 px/s and loops seamlessly on a repeated list. The first set is real text in a `ul aria-label="Engagement models"`; the repeats are `aria-hidden`. It pauses with the hero control. Names only, never logos (rule 9) |
| Headline block | x = 40, bottom 131, max width 700. h1 at `--text-display`, two lines: "IT professionals / for U.S. teams" (pending sponsor, §10) |
| Lead | 20 below the h1, max 500, `--text-lead`, `--fg`, with the existing sentence |
| Doors | 37 below the lead, two buttons with a 12 gap |
| Scene | Full bleed behind everything (§6). The horizon crosses x=0 at about 41% of the height and falls to the right; the light breaks at x = 71% |

### 390 x 844 (also checked at 375 x 667)
The hero becomes a single column with padding 120 top, 20 sides and 72 bottom. In order:
1. h1 at 44/46.
2. The lead, 16 below.
3. The doors, 28 below, side by side.
4. The scene's horizon, passing behind the gap after the doors (the horizon sits at about 54% of the height).
5. The index, 96 below the doors, at 23/28 with 12 gaps.
6. The model row, 40 below the index, on one line if it fits, otherwise wrapping with 16px gaps and **no dashes**.

At 375 x 667, both doors must sit fully inside the first screen. That holds at this padding: the doors end at about y=430.

**What it replaces:** the framed photo, the pill header, the 80px top-left h1, the trust row and the open-roles card (§10).

## 6. The hero background: the reference video (sponsor amendment)

**Layers, bottom to top:**
1. The hero box, `--color-night`, full width, `100svh`.
2. **Mask wrapper:** absolute, inset 0, z 0, `mask-image: radial-gradient(112% 108% at 56.2% -11.3%, #000 90.13%, transparent 100%)`.
3. **Filter wrapper:** `filter: contrast(1.44) grayscale(1)`.
4. **The video:** `autoplay muted loop playsInline`, `preload="auto"`, `object-fit: cover`, centred, `aria-hidden`, no poster. Until the first frame decodes, the night surface is the poster. It has no entrance animation. It is the same video at every width.
5. **Grain:** our own SVG-turbulence tile (not theirs), `background-size: 93.5px auto`, repeat, wrapper opacity 0.13. It goes on night sections only.
6. **Hairlines:** at 25/50/75%, `--color-night-hairline`, above the video.

**Source:** the hot-linked URL from `hero-motion-spec.md` §1, read from `src/content/media.ts` behind `useReferenceImages`. When the flag is off, the hero renders the night surface plus grain and hairlines, with no video.

**Pause.** A single control pauses and plays both the video and the strip:
- A 40 x 40 square at the hero's bottom right (40 from the right edge, 40 from the bottom; 20 and 20 on phone).
- `--color-night-3` fill, a 1px `--color-night-line` outline, our own pause and play glyphs.
- `aria-label` "Pause background motion" and "Play background motion", with `aria-pressed`.
- The choice persists for the session.

**Reduced motion:** the video does not autoplay and shows its first frame, the strip is still, and the load choreography is skipped.

**Contrast:** white text over the video must measure 4.5:1 on the build, at the h1, lead, index and strip, at 1280, 1440 and 1920 and at 390. hs-qa measures it from real pixels. If a point fails, the fix is a top shade of `rgb(6 6 6 / 0.6)` running to 0 over the top 30%, never a change to the video.

## 6b. Fallback, not in use: the drawn First light scene

This section is kept for the day the video must be replaced by licensed media and no licence is bought.

**What it is.** The logo's own construction scaled to the hero: sky, a dark gap, and a ground of dark matter whose curved edge is the horizon. The light breaks from behind the ground at the right of centre. Near the light the sky falls off into a dot matrix (a 7px pitch, 6px on phone), and faint points of light are scattered on the ground where the light lands. Everything is monochrome. It is not a video, it uses no images, and it is not an orb.

**How it is built.** Layered CSS gradients and masks on `aria-hidden` divs, as in the study. That means no network asset, no LCP candidate, and no main-thread work. Two changes from the study:
- **Remove the grain layer.** It is reference texture, and an overlay blend over the full viewport costs paint for no gain.
- **Drop the `.lights` layer under 768** (the study already does this).

**Motion.**
- **Load:** the light rises once, from opacity 0 and translateY 46px to its rest, over 2.6s from 0.35s, on `cubic-bezier(0.16,0.8,0.2,1)`.
- **Afterwards:** it is still. The study's infinite 11s "breathe" is removed. Ambient motion on a hero is decoration, and it would trigger WCAG 2.2.2.
- **Pause control:** because nothing on the page moves for more than 5s, none is needed. If a later request adds ambient motion, it ships with a visible 40 x 40 square pause button at the bottom right of the hero and a static state.
- **Reduced motion:** the scene renders at rest from the first frame.

**Contrast.** The h1, lead and doors sit over the ground (`#060606` to `#101010`). The index and model row sit in the upper sky. The top shade gradient (`rgb(6 6 6 / 0.82)` to 0 over the top 30%) stays, and the model row must measure 4.5:1 or better against its worst-case backdrop at 1280, 1440 and 1920. If it fails, the shade extends down to 40%. hs-qa verifies this with real pixels, not computed colours.

## 7. Header and menu

**Header.**
- Logo left and menu icon right on every page.
- On inner pages, the four primary links also sit in the header row at x = 50% in `--text-ui`, 32px apart (pending sponsor, §10).
- On Home those links stay hidden while the hero index is in view, and fade in over 300ms once it leaves.
- **Theme:** the header takes the `data-theme` of the section under it, chosen by an observer. Blend modes are not used.
- **Over scrolled content:** once the page has scrolled 80px, the header gets a backing of `--surface` at 0.88 with `backdrop-filter: blur(12px)`. This fixes the collision visible in the study's v3-rest.png, where the name sits on top of the lead text.

**Menu** (one menu at all widths; replaces `MobileMenu`).

At 1024 and up it is a 2 x 2 split:
- **Left half, full height:** night-2, holding a `--text-label` "HORIZON SOFTECH" and a statement at 44/48.
- **Top right:** paper, with two link columns under mono labels. PAGES holds Hire Talent, Find Jobs, Solutions, About and Contact. MORE holds Submit your resume, Job seeker FAQ, Recruitment fraud alert and Privacy Policy.
- **Bottom right:** night, a large crop of the mark in the **mono variant**, white at 8% opacity. The confirmed email and address go at the bottom left of that panel once `company.ts` confirms them.
- **The study's full-colour mark at 150% scale is rejected.** At that size the gradient becomes a glowing green orb, which the brand bans.

Under 1024 the menu is one panel on paper: the link columns stacked, then the contact line.

**Amendment 2026-12-14:** this overlay is built now (§9.0 H), not later. The interim dropdown, its scrim and the green "Request talent" pill are retired from Home.

### 7a. Round 3 rulings (2026-12-14)

Sponsor, verbatim: "I feel like image 4 should be in the nav bar rather than on the hero side, so we can use that space for something else. When we compare images 5 and 6, we can see a significant difference. We need to address it, and I don't want a background that's entirely solid color. We need to come up with a better solution." (Full message: `round3/spec.md`.)

**Nav links in the bar, every page including Home** (supersedes the "hidden while the hero index is in view" rule above):
- **Position:**
  - The bar is 78 high, logo at x = 40, menu icon at 1368 to 1400.
  - The four links (Hire Talent, Find Jobs, Solutions, Company) sit in one row starting exactly on the 50% hairline (x = 720 at 1440), 28px apart, inside column 3. "Company" ends at 1074, inside the 1080 hairline (HS-076 review: at 32 it overran by 6px; at 30 it touched the line).
  - Vertically centred at 39. Each hit box is 44 high, with 12px padding top and bottom and 0 at the sides.
- **Type:** Manrope 15/20, weight 500, tracking -0.01em, title case as written in `nav.ts`.
- **States, over night:**
  - Rest: `--color-on-night-2`.
  - Hover and `:focus-visible`: `--color-on-night`, plus a 1px underline 3px below the baseline, drawn from the left on the hover spring (bounce 0.2, duration 0.4).
  - Focus also gets the 2px `--focus` outline at offset 4.
  - Current page: `--color-on-night` with the underline held, and `aria-current="page"`.
- **States, over day:** the same, with `--color-on-day-2` and `--color-on-day`.
- **Below 1024:** the links are hidden; logo and menu icon only, and the links live in the menu.
- **With the menu open:** the links fade to 0 over 200ms and become `inert`, so the bar shows only the logo and the close icon, as in the reference.
- **Hero load:** the links arrive with the header bar (opacity only, 1.0s, spring A). They do not stagger.

**Hero right column after the index leaves.** The moving strip stays where the reference puts it: 720, 307, 360 x 51. The freed block (x 720 to 1080, y 44 to 266) stays empty until the sponsor names a use. Options for the sponsor:
- (a) The three engagement models as a 34px index of links to their pages. The strip keeps scrolling the same names, or retires.
- (b) "Latest roles": three live job titles from `jobs.ts` at 34px, each linking to its role. This only becomes possible once real roles exist (rule 9).
- (c) One confirmed company fact at 34px (for example a founding year or headquarters city), once `company.ts` confirms it.

**Menu overlay at 1024 and up (supersedes the panel colours in §7). The lead's plan is confirmed:**
- **Left half, 720 x 900:**
  - The base is `--color-night`.
  - The reference's dot-field picture sits over it, cover, `grayscale(1)`, `mix-blend-mode: exclusion`, hot-linked behind `useReferenceImages` (HS-066 licence list).
  - Then `--color-night-scrim` (rgb 6 6 6 / 0.35: lowered from 0.40 at the HS-077 review, then set to 0.35 once the corrected grain was over the content, the lowest value that holds the statement's 3:1 floor, measured 3.28:1 at the worst point; 0.30 gave 2.97) over the whole half, then grain.
  - The kicker is 16/27.2 weight 400 `--color-on-night` at 175, 335. The statement is 44/48.4, tracking -1.32px, at 175, 369, 369 wide.
  - The foot line is `--font-label` 13/16.9 uppercase, tracking 0.26px, `--color-on-night-2`, at 40, 843. It shows the address only through the confirmed gate.
  - With the reference-media flag off, the half is night plus grain.
- **Top right, 720 x 450:**
  - `--color-mist` under grain. Pure `--color-day` read whiter than the reference's grey paper.
  - Labels: `--font-label` 13/16.9 uppercase in `--color-on-day-2`, at x = 895 and 1085, y = 96.
  - Links: Manrope 18/21.6 weight 500 in `--color-on-day` at opacity 0.8, first at y = 137, pitch 37.5, hit box 180 x 38.
  - A 20px up-right arrow sits 2px after every label at rest.
  - Hover and focus: opacity 1, weight 700 (the reference's measured weight), and the measured arrow swap (the old arrow leaves up and right, the new one enters from 17px left and 14px below, clipped to 20 x 20, on the hover spring).
  - Our arc is removed.
- **Bottom right, 720 x 450:**
  - The reference's building photograph, cover, `grayscale(1)`, `mix-blend-mode: exclusion`, hot-linked as above.
  - A foot gradient from `--color-night-scrim-strong` (rgb 6 6 6 / 0.70) at the bottom edge to transparent over 140px.
  - Today's date in `--font-label` 13/18.2 weight 400 (we load only 400) in `--color-on-night`, at 760, 842, formatted "Dec 14, 2026".
  - No social squares.
- **Contrast:** hs-qa measures from real pixels, worst run of the grain. Floors: 3:1 for the 44px statement (large text) and 4.5:1 for the kicker, foot line and date. If a floor fails, raise `--color-night-scrim` in steps of 0.05; never brighten the text.
- **Below 1024:** a single panel in `--color-day` under grain with the link columns stacked and the date line. No pictures.

### 7b. Comparison rulings at 1905 wide (2026-12-14)

Sponsor, verbatim: "Look at how different these are. Make sure they look very similar."

1. **Grain (supersedes the grain lines in §6 and §7a).**
   - Our own speckle tile, matched to the reference's statistics: opaque, mostly near-black with bright specks, mean about 54 of 255.
   - It lies **over** each section's content: opacity 0.13, normal blend, z-index 1, `pointer-events: none`, `aria-hidden`.
   - Targets: day sections render at about 229, night at about 12.
   - `--color-day` stays white. The menu's top-right panel returns to `--color-day` (this reverses the 7a switch to mist; mist would render at 213, too dark).
   - hs-qa re-measures text contrast with the overlay in place.
2. **Header: no backing (option a).**
   - The bar has no fill, no blur and no edge. The logo and menu icon always float, and take the colour of the section under them with a 300ms colour transition.
   - The four links show at the top of the page (scrollY < 80) and on any scroll up of 8px or more. They hide on scroll down: opacity 0 and translateY -8 over 200ms, with `pointer-events: none`.
   - A link that receives keyboard focus brings the row back (`:focus-within`).
   - Reduced motion: show or hide without the travel.
   - **Local backing (amendment, 2026-12-18 review).** A backing sits behind the link row whenever the row is visible and scrollY > 80, on any surface. On the way back up, the links otherwise land on top of body text (seen: "Job seeker FAQ" directly over "Hire Talent").
     - The logo and menu icon get the same backing whenever the page is scrolled past 80px, on any surface. (Amended 2026-12-18: with the narrower rule, the logo landed on body text over a plain night section at 1905.)
     - Values: `--color-night` at 0.70 or `--color-day` at 0.70 by theme, `backdrop-filter: blur(8px)`, padding 8/16.
     - Radius 0, with the edges feathered by a 16px `mask-image` fade on all four sides. No rounded pill (the system is square) and no hard edge.
     - At the top of the page (scrollY ≤ 80) there is no backing.
3. **Footer wordmark: match the reference.**
   - The whole word "horizon" is visible, fitted to the inner width (viewport minus 2 x 40), never cropped.
   - Manrope 600: the word's shape stays ours under the standalone rule.
   - `--color-on-night` (the grain brings it to the reference's light grey, about 229).
   - Under it, the copyright line: `--font-label` 13/16.9, `--color-on-night-2`, centred, 24 below the word and 24 above the page bottom.
4. **Mono weight (supersedes "Geist Mono at 400" in §2 and the 400 date in §7a).**
   - Every Geist Mono text renders at weight 300, as measured in the reference: section labels, row labels and descriptions, step labels, footer column labels and the copyright. The menu date renders at 200.
   - Geist Mono is loaded as the variable font.
   - A `:where(.font-label)` base rule sets 300, so no component sets `font-normal` on mono text.
   - Section labels and their mark use full strength (`--color-on-night` / `--color-on-day`), as the reference does.

Opening and closing: panels fade from 0 and slide 24px over 450 to 600ms, with the close icon morphing from the two lines. Behaviour: a focus trap, `inert` on `main`, a scroll lock, Esc to close, focus returned to the menu button, and `aria-expanded` and the label kept in sync.

## 8. Motion

**Load, Home hero (measured; supersedes the list after this table).** Every item starts at opacity 0.001 (so it counts as painted for LCP) with the offset shown, and goes to opacity 1 with no offset. "Spring A" is stiffness 400, damping 65, mass 1: overdamped, 93% at 0.4s, no overshoot.

| Element | From | Delay | Transition |
|---|---|---|---|
| Headline block (h1) | y +90 | 0s | spring A |
| Lead | y +90 | 0.15s | spring A |
| Doors (both together) | y +90 | 0.5s | spring, bounce 0.2, duration 0.6 |
| Index lines 1 to 4 | x +60 | 0.4, 0.5, 0.6, 0.7s | spring A |
| Header (logo and menu icon) | opacity only | 1.0s | spring A. Keyboard-reachable and clickable from the first frame |
| Strip and video | no entrance | | |

These apply at every width. Under reduced motion everything renders at rest. On phone the h1 stays 44/46 at 390 and drops to 40/42 at 375 and below; the spec's "about 48" is overruled because "professionals" must not break in Manrope. The earlier list below is superseded for the Home hero.

**Load (superseded for the Home hero).**
- **h1:** 900ms from 50ms, colour `#8A8A8A` to `#FFFFFF` and translateY 10 to 0. **No opacity fade on the h1**: it is the LCP element and must paint at once.
- **Index lines:** a stagger of translateX 14 to 0 plus opacity, 700ms each, starting at 0.70s, 90ms apart.
- **Lead and doors:** fade over 800ms from 0.9s.
- **Header and model row:** fade over 600ms from 0.6s. That is earlier than the study's 1.25s, because the menu must be reachable at once.
- **Total:** the sequence finishes before 1.7s. The scene finishes at 2.95s.

**Scroll statement (S1).** This is `StatementPin`, restyled. Each word goes from `--fg-3` to `--fg` through a CSS scroll-driven animation, never a scroll listener. The real text stays in the DOM at full colour for assistive tech. Under reduced motion, or without scroll-timeline support, it renders at full `--fg`. It is laid out at x = 50% with a max width of 600, and opens with the section label "TWO DOORS". The study's `margin-left: calc(50% + 61px)` is off-grid and is corrected to 50%.

**Reveals.** Section headings and rows use the existing `Reveal` and `TextReveal`: opacity plus translateY 12, 600ms, a 60ms stagger, once.

**Still in force from motion.md everywhere except the Home hero** (where the sponsor lifted it on 2026-12-14 for the video and the strip only): no loops, no marquees, no count-ups, no cursor followers, no parallax, and no smooth-scroll library. **Retired:** the framed hero that opens, the curtain, the two-card scale-and-swap, and the spring.

## 9. Page rhythm and components

### 9.0 Home below the hero: the reference's blocks carrying our content (ruling 2026-12-14, overrides the rest of §9 for Home)

Sponsor, 2026-12-14, verbatim: "not just hero , see if we can capture the other parts of the page. I dont like the green things in this current page".

What that means:
- Home takes the reference's own blocks, in their layout and behaviour, filled with confirmed content from `src/content/home.ts`.
- Green leaves the page UI entirely: the green pill, the green wordmark, green surfaces and the green dots. The First light logo at header size keeps its colours.
- The v2 structures (`StackingCards`, `ProcessAccordion`, `HomeModels`, the cream cards) no longer appear on Home.

**Shared values** (measured in `scratchpad/armory/body/sections.json`):

| Element | Values |
|---|---|
| Section label | Our 18 x 9 horizon-arc glyph (not their hatch), then Geist Mono 13/16.9, uppercase, tracking 0.26px, top 170 |
| h2 | Manrope 60/60, weight 400, tracking -1.8px, at x = 390, width 430 |
| Blurb | 16/27.2, 660 wide, 20 below the h2 |
| Light sections | `--color-day` under the grain, hairlines `--color-day-hairline` |
| Entrance motion | Only label, h2 and blurb move: opacity 0.001 to 1, spring bounce 0.2 / duration 0.4, delays 0 / 0.1 / 0.2. Nothing else animates on enter |

Phone: the h2 is 40/42, tracking -1.2px. The 390 offset drops to the 20px margin.

**Order:**
1. Hero
2. S1 statement (built)
3. A
4. B
5. C
6. D
7. E
8. F
9. G

Consecutive light sections (D, E) are allowed, as in the reference; the "never two paper sections" rule is withdrawn for Home.

**Reference images and icons.** None of the reference's illustrations, icons, logos or mock screens appear. Where the reference has an icon or illustration, we use a Geist Mono index (01, 02 and so on) or nothing, as each row below says.

| # | Reference block | Theme | Content key | In place of their art | Deviation and reason |
|---|---|---|---|---|---|
| A | S2 columns on the dotted ground | night | `home.doors` (h2 and the two doors) | No illustrations. The column top carries a mono index (01 Employers, 02 IT professionals) on the dotted ground (`--color-night-dot`, 1px dots on a 12px pitch) | Two doors, each spanning two of the four columns, instead of four equal ones. There are exactly two doors, and their equal weight is a PM requirement |
| B | S8 split, video left half | day | `home.models` | The three line icons become mono 01 to 03. Each item: name, one line, and the text link "How {name} works" | The left-half loop is hot-linked behind `useReferenceImages` (sample only, contrast 1.39, greyscale). With the flag off: a night-2 panel with grain, no image |
| C | S9 heading plus full-width segment tab bar and panel | night | `home.process` | The tab icons become the mono step numbers. The panel holds step name, step text at 40/46, and "You decide at the end of each one" as the chip. No mock screen | Tabs follow the ARIA tabs pattern with arrow keys |
| D | S5 row list | day | `home.seekers` (links plus its button) | The client-logo cell becomes the mono index. The year tag becomes the link's kind (e.g. JOBS, FAQ, SAFETY). Their arrow becomes our 16px arrow | None |
| E | S13 FAQ split | day | `home.faq` | The row icons are removed. The +/close behaviour stays | The left column's contact button goes to `/contact`, using a `button` variant on day (`--color-on-day` fill) |
| F | S14 band over the looping video | night | `home.close` | No email field | Both doors ("Request talent" and "Find jobs") instead of a single action, keeping equal weight. The video is hot-linked behind the flag (filter as given, opacity 0.6, bottom fade); with the flag off it is night with grain |
| G | S15 footer, all pages | night | `nav.ts`, `company.ts` | The large mark is the First light **mono** variant in `--color-on-night` (the colour mark at that scale becomes the banned orb). Link columns under mono labels. The name "horizon" is set huge and cropped by the bottom edge, in `--color-on-night` | The green wordmark and green flood are retired |
| H | Menu: the §7 2 x 2 overlay (HS-058), brought into this pass | night/mist | `nav.ts` | Mono mark crop at 8% | The interim dropdown and green pill go |

**Not carried:** S3, S4, S6, S7 and S10. The four review-only sample sections (testimonials, featured role, skill panel, resources) come off Home. They return in the S11 and S12 looks only if the sponsor asks.

**Verdict, 9.0:** A to H have a green signal for implementation.

**Motion parity amendments (2026-12-14, HS-073).** Sponsor, verbatim: "I think this section is not in colour. Add the same image from this webiste to ours. in this section on mouse hover it must come. Check likewise what ever animation are there we need all of them in this webiste." The source is `anim-audit/motion-audit.md`, and its section 8 exclusions stand (rule 9).

- **Button icon.** It is the reference's pixel double chevron, which marches over 14 frames at 200ms each. It holds frame 1 on hover, on focus and under reduced motion. This supersedes §4's "our own north-east arrow" for every door button. The hero's pause control also stops every chevron on the page for the session (WCAG 2.2.2).
- **Day button at rest.** The label is never flush against the block: padding-left is 18px after the block (the label starts at x = 60) and padding-right is 22px, with width auto and a minimum of 170. On hover the label shifts 32px left, as measured.
- **Rows (D).**
  - Each row is fixed at 190 high.
  - The description is 430 wide and may run to three lines. This uses the reference's geometry: title 30 below the row top, description from 97 to 160, 30 clear below it. No copy is trimmed. (Accepted at the HS-073 re-review; replaces "470 wide, at most two lines".)
  - The index is centred in column 1 on both axes, in Geist Mono 20/24: `--color-on-day` at rest, `--color-on-night` over the picture.
  - Hover and focus show the picture, the chevron travel of 27px and the 6% wash, as measured. The pictures are the reference's four, hot-linked as samples only, with no green.
- **Fades, menu and footer.** The scroll fades, the footer link arrow, the menu drop (30° bars) and the menu link arrow are as measured. Content that has not faded in must be at opacity 1 without JavaScript and in full-page capture, never stuck at 0.001.

**Review amendments (2026-12-14, after the HS-060 build):**
- **A, the statement becomes the section's h2.** It sits at x = 390, 45/51, tracking -2px, 660 wide, with the scroll fill kept. Under it goes hs-cmo's sub-line at 16/27.2, 20 below. The door cells follow directly. The separate "START HERE / Hiring, or looking?" head is removed.
- **A and B, original isometric line drawings (lead, approved)** replace the centred numerals and the index numbers. They are inline SVG, `aria-hidden`, `focusable="false"`, in `currentColor`.
  - Doors: 220 wide, centred in the dotted panel. Stroke 1.5 `--color-on-night` with `vector-effect: non-scaling-stroke`, faces `--color-night-2`, hatching `--color-on-night-3`.
  - Models: 64 wide in the icon slot. Stroke 1.25 `--color-on-day`, light face `--color-mist-2`, dark top `--color-on-day`.
- **D, one description per row.** Geist Mono 14/21, `--color-on-day-2`, 430 wide, 97 below the row top, in the title column.
- **Header theme.** Over day sections the header uses a `--color-day` backing at 0.88, text `--color-on-day`, and the default logo variant. Over night sections it uses a `--color-night` backing at 0.88, not grey.
- **C, panel.** The empty left half carries the step number at 100/100 Manrope 400 in `--color-on-night`, with "STEP 01 OF 04" in the label style 20 above it. The chip becomes square: radius 0, 1px `--color-night-line`, Geist Mono 11 uppercase, `--color-on-night-2`.

**Alternation.** Night is the default, and paper sections punctuate. Two paper sections never sit back to back. A theme change is a hard edge with no gradient and no radius. Section padding is 160/160 at desktop, 120 at 768 and 96 on phone. A heading block sits 80 above its content (56 on phone).

Home order:

| # | Section | Theme |
|---|---|---|
| 1 | Hero | night |
| 2 | Statement | night |
| 3 | Two doors, employer and job seeker cards | paper |
| 4 | Engagement models, stacking cards | night |
| 5 | Process | paper |
| 6 | For IT professionals | night |
| 7 | FAQ | paper |
| 8 | Request-talent form | night |
| 9 | Footer | night |

**Components that carry over with a restyle only** (tokens and radius 0; structure kept):
- `StatementPin`: becomes the fill statement.
- `StackingCards`: night-2 cards, a hairline top border, and the section label inside each card.
- `FaqTabs` and `FaqList`: S13 split. On the left, h2, blurb and contact button in columns 1-2. On the right, tabs and the accordion in columns 3-4, with a + that rotates 45°.
- `ProcessAccordion` and `ProcessSteps`: rows divided by `--line`, each with a mono step number.
- `HomeModels`
- `Eyebrow`: becomes the section label in §4.
- `CtaBand`, `DarkBand`
- `JobAlertsForm`, `ContactForm`, `ApplicationForm` and the form parts: square fields 48 high, an underline style on night, `--danger-*`.
- `FactRows`: P4's sticky fact column on job detail and engagement-model pages.
- `SiteFooter`: the giant wordmark stays, set in `--fg` on night instead of green, with link columns under mono labels.
- `Reveal`, `TextReveal`, `RevealObserver`: unchanged.

**Components that need a rebuild:**
- `SiteHeader`: blast radius, one ticket.
- `MobileMenu`, which becomes the all-widths menu.
- `Button`: the square icon-block button.
- `HomeHero` and the scene.
- The hairline layer: new and small.
- The 404 page: P8.

**Retired:** `HeroFramed`, the curtain, cream frames and tiles, the glass card, the green pill, the dark pill, chips at radius 30, and two-tone headings.

## 10. Open sponsor decisions

1. **The h1.** The proposal is "IT professionals for U.S. teams" (hs-cmo, built from confirmed facts). Today's h1 does not fit at 100px. If the sponsor keeps the long line, the display size drops to 72/76 and the composition loses much of its force.
2. **Navigation on inner pages.** I recommend the four links in the header at the 50% line plus the menu icon. Icon-only navigation, as the reference does it, hides where a buyer can go. Icon-only on every page is the sponsor's alternative.
3. **A licence for the video before launch.** Either buy a licence for the reference video or commission or license a replacement, monochrome with the same filter and mask. If neither happens by Gate 3, the hero ships the drawn scene (§6b). The video has no place on a published site without a licence.
4. **Performance.** 4.78MB autoplays on phones. It does not change LCP (the h1 is the LCP element), but it costs data. The sponsor may approve it as measured, or a smaller encode can come with the licence.
4. **The open-roles card.** I recommend it leaves the hero. `jobs.ts` is empty, and a sample figure cannot ship (rule 9). Open roles become a paper section on Home once real roles exist.

## Appendix: what we take from the reference and what we do not

| Id | Ruling |
|---|---|
| H1 Background video | Not taken. Replaced by our CSS First light scene: no asset, no loop, no LCP cost |
| H2 Headline bottom left | Taken: 100/100, bottom left, the top left left empty |
| H3 Services index in the hero | Taken, as our four primary destinations, real links on the 50% line |
| H4 Client-logo ticker | Not taken (no confirmed logos, marquees banned). Its slot holds the engagement-model row |
| H5 Four-column hairline grid | Taken: lines at 25/50/75%, `--color-hairline` |
| H6 Icon-only header, blend mode | Partly taken: the menu icon, yes; blend mode, no (per-section theme instead); icon-only on inner pages is open (§10) |
| H7 2x2 menu overlay | Taken in structure; our statement and links, a mono mark crop, no photo, no video |
| H8 Square button with icon block | Taken in shape and behaviour; our arrow glyph, our sizes, equal mirrored doors |
| H9 Load sequence | Taken in idea; our order and timings, no opacity on the LCP h1 |
| H10 Scroll-filled statement | Taken via `StatementPin`; the row of round icons is not taken |
| H11 Phone order | Taken: headline, lead, doors, index, models |
| S1 Scroll-filled statement | Taken (same as H10), once per page at most |
| S2 Capability columns with isometric art | Not taken: template cliché, and the illustrations are theirs |
| S3 Statistics row | Not taken (rule 9) |
| S4 Showreel | Not taken: out of scope |
| S5 Case-study list | Pattern held for later; no case studies are confirmed |
| S6 Product block, mock screen | Not taken: we have no product |
| S7 Dashboard cards | Not taken: fake metrics |
| S8 Approach, split with looping video | Layout taken (half media, half text); no loop and no video, a still owned image or the scene instead |
| S9 Tabbed features | Pattern available for process; `ProcessAccordion` covers it |
| S10 Integrations grid | Not taken: no partner logos |
| S11 Star testimonials and ticker | Not taken (rule 9; stars are a cliché) |
| S12 Articles | Not taken: no blog at launch |
| S13 FAQ split with tabs | Taken: `FaqTabs` restyled |
| S14 Newsletter over dither video | Not taken; `JobAlertsForm` in a plain night band if needed |
| S15 Footer with a giant cropped wordmark | Ours already; recoloured |
| S16 Alternating dark and light, dither, grain | Alternation taken; the dot matrix only inside the scene; grain not taken |
| S17 Hatch mark and mono label | Label taken; our horizon-arc glyph instead of the hatch |
| S18 One sans plus a mono | Taken as a structure, in our faces: Manrope and Geist Mono |
| P1 Pricing | Not taken: no pricing |
| P2 About with dials, badges, team tiles | Not taken: unprovable figures and badges, no team photos |
| P3 Projects index | Not taken at launch |
| P4 Sticky fact column | Taken for job detail and engagement-model pages (`FactRows`) |
| P5, P6 Articles | Not taken at launch |
| P7 Contact form plus contact row | Taken; confirmed facts only, no map unless the address is confirmed |
| P8 404 | Taken: label, "404" at `--text-display`, one line, one button |

## Verdict: Home hero, HS-057

**Green signal for implementation under HS-057** on the terms of this document:
- the reference video with its filter, mask, grain and hairlines (§6);
- the measured load table and the button spring;
- the strip of engagement-model names at 25 px/s;
- the two filled doors, Manrope with Geist Mono labels, and the header backing;
- the pause control and reduced-motion behaviour (§6).

Before merge, hs-qa must confirm 4.5:1 over the video, the menu's focus trap and Esc, and hover on focus. Ship-readiness is a separate verdict: there is no public launch with the video until the licence decision (§10.3) is made.

## Earlier verdict on the first-screen study (`hero-study/hero-v3.html`), superseded on the scene and load

**Approved with changes as the basis for build.** Make these changes before the sponsor sees it again:
1. Set the type in Manrope, not Inter.
2. Remove the infinite breathe animation.
3. Make the h1 load animation colour and translate only, with no opacity fade.
4. Make both doors filled, as a mirrored pair.
5. Give the header a backing once the page scrolls.
6. Use the mono variant at 8% for the mark crop in the menu.
7. Remove the grain layer.
8. On phone, set the margin to 20, the hero top padding to 120 and the button width per §4, and drop the dashes from the model row.
9. Set the lead weight to 400.
10. Put the statement on the 50% line.
11. Prove 4.5:1 for the model row over the scene.
12. Add a focus trap, `inert` and focus return to the menu.

No token moves until the sponsor approves the first screen and the current tree is committed.
