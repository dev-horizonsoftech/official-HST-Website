# Research: "Margin Advisory" hero and "Kvist" content presentation

Ticket: HS-025. Date: 2026-11-24. Status: research input for hs-cdo, not a spec.

Two Framer reference templates the sponsor reviewed. This file records structure, proportions and behaviour so that an original implementation can be specified in our stack (Next.js, Tailwind v4, `motion/react`, transform and opacity only, reduced motion respected). Nothing from either template is reused: no code, copy, images, font files or brand colour values. Typefaces and colours are described by category only.

## Method

- Live previews loaded in headless system Chrome through Playwright at 1440x900 and 390x844.
- Numbers are from `getComputedStyle` and `getBoundingClientRect`. Motion was sampled per animation frame from navigation start. Contrast ratios are WCAG 2.x, computed from the rendered colours.
- "cpl" is characters per line: block character count divided by rendered line count.
- "vh" and "vw" fractions refer to the 1440x900 viewport unless stated.
- Pages inspected. Margin: home only. Kvist: home, how-we-work, one engagement detail, one note (article), partners index.

---

# Part A. Margin Advisory hero

## A1. What it is

A centred, light-background hero in four stacked layers: a floating pill nav; a centred serif headline whose second line is the accent phrase; a supporting line and a "field-shaped" CTA; then a large rounded media block that starts inside the first viewport and grows as you scroll. A single line illustration (a ribbon that turns into an upward arrow, with four small walking figures) sits behind the copy and draws itself on load. A wordmark marquee closes the hero.

## A2. Simplified DOM outline (1440)

```
div  header band        fixed, full width, 78px tall, transparent
  nav  pill             490x46, 16px from top, centred, full radius, white, soft shadow, padding 6
    a    logo           wordmark + accent-coloured full stop
    div  links          4 x a (pill-shaped hit areas, padding 8/12, gap 4)
    a    CTA            dark pill 106x33

div  hero               1440x1344, flex column, centred, padding 152/48/0, gap 72, overflow clip
  div  glow             absolute, 720px circle, left edge, 30% opacity, 60px blur
  div  glow (artwork)   absolute, 1440x460 band, 24% opacity, 60px blur
  div  artwork          absolute, 1440x520 at top 96, behind copy
    svg  role=img + aria-label, viewBox 1200x900 (15 paths, 7 groups)
  div  copy             840 wide, flex column, gap 24, z-index above artwork
    h1                  per-character spans; line 2 is the accent phrase
    p                   supporting line, max 520 wide
    div  CTA "field"    500x60, radius 20, white
      p                 short reassurance line (looks like a placeholder)
      a                 dark pill button 195x48 with circular arrow badge
  div  showcase         1040x560 natural size, radius 20, large soft shadow, overflow clip
    div  photo          greyscale, scaled 1.4 inside the frame
    div  shade          gradient for card legibility
    div  card           380x328 white card, bottom right, 40px inset
  div  clients          1344x96, marquee of wordmarks, 96px edge fades
div  next section       padding 104/48, left-aligned heading, ledger rows
```

## A3. Measured proportions (1440x900)

| Element | Measurement | Relative |
|---|---|---|
| Nav pill | 490x46, top 16, radius full, padding 6 | 34% vw wide |
| Nav link text | sans 14px / 16.8px, weight 400, muted grey | |
| Nav CTA | 14px, weight 600, light text on dark pill | |
| Hero top padding | 152px | 0.169 vh |
| Hero side padding | 48px | 3.3% vw |
| Copy column | 840px | 58% vw |
| Headline | serif 48px / 50.4px (1.05), weight 400, letter-spacing -0.01em, centred | 2 lines |
| Headline measure | lines of about 31 and 21 characters; column fits about 35 | 26 cpl average |
| Headline to supporting line | 24px | 0.027 vh |
| Supporting line | sans 18px / 27.9px (1.55), muted, max-width 520, centred | 48 cpl, 2 lines |
| Supporting line to CTA | 24px | 0.027 vh |
| CTA field | 500x60, radius 20, padding 6/6/6/20, soft drop shadow | bottom edge at 0.463 vh |
| CTA field text | sans 15px / 23.25px, muted | |
| CTA button | 195x48, full radius, padding 6/6/6/22, gap 14, label 14px weight 600 | |
| CTA to media block | 199px (filled by the illustration) | 0.22 vh |
| Media block at rest | 956x515 rendered (scale 0.92), top at 616 | top at 0.684 vh; about 55% of its height is above the fold |
| Media block natural | 1040x560, ratio 1.86:1 | 72% vw |
| Card over media | 380x328, 40px from right and bottom edges | 37% of block width |
| Logo strip | 96px tall, top at 1248 | |
| Hero total height | 1344px | 1.49 vh |

Vertical rhythm inside the copy block is a single 24px step. The larger 72px step separates copy, media and logo strip.

Accent treatment: the accent phrase is the whole second line of the headline, set in one saturated blue at the same weight and style as the first line. No italic, no underline, no highlight. The same blue appears as the full stop in the logo, on the card's checked items and on a status dot lower down. One accent, used sparingly.

Card contents (structure only): monospaced uppercase 12px label with a period marker, serif 22px title, five 14px checklist rows divided by hairlines (two checked and bold with a 10px monospaced tag chip, three struck through), monospaced tally footer. It reads as a miniature of the firm's deliverable.

## A4. Load sequence

The page hydrates at about 245ms after navigation in our runs. Times below are relative to that moment. Nav, glows, media frame and photo are present at first paint and have no entrance.

| Order | Element | Start | Visible duration | Properties |
|---|---|---|---|---|
| 1 | Headline, per character | 0ms (line 2 lags about 50ms) | 90% done at about 450ms, settled at about 1.15s | opacity 0 to 1, y 28px to 0, blur 10px to 0 |
| 2 | Card on media block | about 250ms | about 1.0s | opacity 0 to 1, y 20px to 0 |
| 3 | Illustration ribbon | about 290ms | about 2.6s | stroke draw through a mask (dash 0 to 1 on a 240-unit stroke) |
| 4 | Supporting line | about 350ms | about 1.0s | opacity 0 to 1, y 16px to 0 |
| 5 | CTA field | about 450ms | about 1.0s | opacity 0 to 1, y 16px to 0 |
| 6 | Logo strip | about 600ms | about 1.0s | opacity 0 to 1, y 16px to 0 |
| 7 | Four figures on the ribbon | about 1.05s, 1.4s, 1.6s, 1.77s | about 0.5s each | opacity 0 to 1, in path order |
| 8 | Card rows | 0.2s to 2.1s | staged | rows change state one at a time (colour and strike-through) |

Easing: every fade follows the same curve, a fast start with a long tail and no overshoot. Sampled progress was 35% at 100ms, 60% at 165ms, 75% at 235ms, 90% at 365ms and 98% at 570ms. That is a critically damped spring or an exponential ease-out. A close original equivalent in Motion is `ease: [0.16, 1, 0.3, 1]` with a duration of 0.9s to 1.0s, or a spring with no bounce.

For our stack: the headline blur and the mask stroke draw are not transform or opacity. The same read can be had with opacity and y on words (not characters) and with `pathLength` on an SVG path, which Motion animates through stroke dash and which the design lead should rule on.

## A5. Scroll behaviour

- Illustration: no parallax and no scroll-linked motion. It scrolls away with the copy. All its motion is the one-off draw on load.
- Media block: scale is tied to scroll position. 0.92 at scroll 0, 0.94 at 100px, 0.97 at 250px, 1.0 from about 390px onward. Linear, no easing. It is the only scroll-linked element.
- Nav pill: stays fixed at 16px from the top over all content. No change of size or colour on scroll.
- Logo strip: continuous leftward marquee at about 36px per second, three copies of the row, 96px fades at both edges. No pause control.
- Hover: nav links gain a 5% dark tint pill. The CTA arrow badge rotates 45 degrees upward.

## A6. Handoff to the next section

No background change and no divider. The hero ends with the logo strip, then 104px of padding, then a left-aligned serif heading (32px) over full-width ledger rows (number, large serif name, small uppercase meta, circular arrow). The signal is the change from a centred composition to a left-aligned 1344px grid. Each following section's content block enters with opacity 0 to 1 and y 24px to 0 when it reaches the viewport.

## A7. 390px version

| Element | 390x844 |
|---|---|
| Nav | pill 374x52, 8px inset; logo left, bordered "Menu" pill right. Opens in place to 374x284 with radius 20: four serif 22px links stacked, then the dark CTA pill |
| Hero padding | 112 top, 20 sides, gap 40 |
| Headline | 34px / 35.7px, 3 lines, about 17 cpl, accent phrase still the last line |
| Supporting line | 17px / 26.35px, 3 lines, about 32 cpl |
| CTA | the field wrapper and its text disappear; only the 195x48 button remains, centred |
| Illustration | 470x352, bleeds 60px off the left edge, sits behind the supporting line and button |
| Media block | 350 wide natural (scale 0.935 at rest), stacked: photo strip on top, card full width beneath on a dark panel |
| Logo strip | 64px tall, 48px fades |
| Hero height | 1141px, 1.35 screens |
| Horizontal scroll | none |

## A8. Accessibility observations (do not inherit)

- Heading order breaks: the card's `h3` comes before any `h2`; a later ledger puts `h4` before `h3`.
- No `main`, no `header` landmark, no skip link, empty `lang` on `html`.
- The CTA "field" looks like a text input and is not one. There is no form on the page. Users may try to type in it.
- Headline is split into one span per character. Screen reader behaviour was not tested; assume fragmented reading unless the full string is exposed separately.
- Focus: only the browser default 1px auto ring. Nothing designed, and it is weak on the dark pills.
- Mobile menu toggle is a `div` with `tabindex`, no `role`, no `aria-expanded`.
- Contrast: supporting text 6.8:1 and accent blue 6.1:1 pass. Struck-through card rows at 50% opacity are about 3.6:1 and fail. Client wordmarks at 50% opacity are about 3.5:1.
- The illustration runs behind the supporting line; two figures sit directly under words at 1440.
- The marquee moves continuously with no pause (WCAG 2.2.2).
- Reduced motion: the y offset is dropped and the scroll scale and marquee stop, but the headline opacity and blur fade still runs.

---

# Part B. Kvist content presentation

## B1. What creates the look

A printed-report feel built from five ingredients: a high-contrast transitional serif at regular weight for anything that is a claim or a question; a humanist grotesque for reading text, set in grey with selected phrases in ink; a condensed cut of the same sans for every label, caption and number marker; hairline rules in two weights that turn content into rows; and one highlighter yellow used a handful of times per page. Warm off-white paper background, near-black ink, mid grey for body, a deep red for ordinals only. Square corners (3px radius on controls), no shadows, no gradients, no cards except two "exhibit" panels.

## B2. Grid and margins

- 1440: 108px side margins (7.5% vw), 1224px content, 12 columns of 80px with 24px gutters.
- Section head: 7 columns for the heading (704px), 5 columns for a short lede (496px), bottom-aligned.
- Inner pages: 4 columns for the section heading (392px), one empty column, 7 columns for body (704px, starting at x 628). The heading stays in the left rail while the text runs on the right.
- Case study block: 5 columns text (496px), one empty, 6 columns for exhibit and photo (600px).
- Section padding: 108px top and bottom on home, 72px on inner pages. Page hero: 60px to 66px top, 30px to 48px bottom.
- 390: 16px margins, single column, 358px content.
- Header: sticky, 64px, 1px light rule beneath.

## B3. Typographic system (computed)

Three families from one superfamily plus a serif. Letter-spacing is zero on all sans text. Negative tracking is used only on serif at 24px and above. There is no uppercase, no italic, no small caps and no special numeral setting anywhere (`font-variant-numeric: normal`).

| Role | Family category | Size / line height | Weight | Tracking | 390px |
|---|---|---|---|---|---|
| Home headline (h1) | transitional serif | 67 / 69 (1.03) | 400 | -0.025em | 40 / 41.2 |
| Inner page title (h1) | serif | 60 / 62.4 (1.04) | 400 | -0.022em | not measured |
| Section heading (h2) | serif | 55 / 58.3 (1.06) | 400 | -0.018em | 34 / 36 |
| Statement heading, case question (h2/h3) | serif | 36 / 40 (1.1) | 400 | -0.012em to -0.016em | 28 / 31 |
| Sub-section heading | serif | 28 / 33 (1.18) | 400 | -0.01em | 24 / 28.3 |
| Row title, article h2, list title | serif | 24 / 29.3 (1.22) | 400 | 0 to -0.008em | 21 / 25.6 |
| Pull quote | serif | 26 / 31.2 (31 / 36.6 on the index page) | 400 | -0.01em | 22 / 26.4 |
| Price, key figure | serif | 20 to 22 / 1.2 | 400 | 0 | same |
| Figure title, ledger emphasis cell | serif | 18 to 19 / 1.3 to 1.4 | 400 to 500 | 0 | same |
| Lede | sans | 18 / 27.9 (1.55) | 400 | 0 | same |
| Article body | sans | 18 / 29.7 (1.65), ink | 400 | 0 | not measured |
| Body large | sans | 17 / 27.2 (1.6), grey | 400 | 0 | same |
| Body | sans | 16 / 25.3 (1.58), grey | 400 | 0 | same |
| Small body, fact values | sans | 15 / 22.5 (1.5), grey | 400 | 0 | same |
| Label (row label, table head) | condensed sans | 14 / 18.2 | 600, ink | 0 | same |
| Meta (dates, durations, breadcrumb) | condensed sans | 14 / 18.9 | 500, grey | 0 | same |
| Caption | condensed sans | 14 / 19.6 | 500, lighter grey | 0 | same |
| Source line, chart labels | condensed sans | 13 / 18.2 | 500 | 0 | same |
| Ordinal marker ("section sign + n", "Week n", step number) | condensed sans | 14 / 22.4 | 600, deep red | 0 | same |
| Button | sans | 14 / 16.8 (primary 15 / 18) | 500 | 0 | same |
| Nav link | sans | 15 / 19.5 | 400, grey | 0 | serif 25 in the open menu |

Scale ratios worth noting: h1 to h2 to h3 is 67 : 55 : 36 : 28 : 24. Body sizes move in 1px steps (15, 16, 17, 18) and each has one job. Labels are always exactly 14px condensed.

### Measure

| Context | Column | cpl |
|---|---|---|
| Home headline | 676px | 18 |
| Home lede | 600px | 70 |
| Inner page lede | 648px | 64 to 80 |
| Section-head lede | 496px | 50 to 66 |
| Case rows (text beside label) | 364px | 39 to 48 |
| Two-column clause text | 602px | 59 to 64 |
| Inner page body, 17px | 704px | 69 to 81 |
| Article body, 18px | 704px | 67 to 83 |
| 390px body | 358px | 38 to 46 |

Body text never runs the full 1224px. Two footnote-style single lines do (116 and 124 characters) and read as fine print by design. The article column's upper end (83) is slightly long; 640px to 680px would hold it under 75.

## B4. Emphasis

- Highlighter mark: one per page in a headline. An inline `mark` behind two words of the h1, flat yellow, square corners, 3px horizontal padding, filling the full line box (91px tall behind 67px type). The home page has exactly one `mark`.
- Highlighted takeaway: the one-sentence conclusion under each chart carries the same yellow behind the whole sentence (15.5px sans in ink).
- Yellow as a rule: a 2px to 3px yellow left border on pull quotes; small square yellow bullets with an ink outline in the article summary box; yellow fill for a selected or confirmed item in the question diagram.
- Colour-shift emphasis in running text: paragraphs are grey, and the phrase that matters is switched to ink, sometimes at weight 600. Seven such phrases on the home page. No italics.
- Family switch as emphasis: in the ledger table the "question" cell is serif 18px among sans cells, so the eye lands on it without weight or colour.
- Deep red: ordinals and markers, practice names, one key fact in the fact strip, one bar per chart, the primary button's hover state. Never for body text or links.
- Underline: only on true inline links. 1px, 4px offset, light grey underline under text-coloured words.
- Strike-through: only in the question diagram, for hypotheses ruled out.
- Numbers are written with units and context in the sentence rather than blown up as statistics. The largest numeral on the site is a 22px price.

## B5. How facts are presented

Every list on the site is the same construction: a 1px ink rule opens the list, 1px light hairlines separate rows, the first column is a narrow label or marker, and nothing is boxed.

1. Fact rows (home hero): ink rule, then label column 120px (condensed 600) and value (15px grey), 18px gap, about 28px row pitch. On inner pages the same facts become a four-up strip of 226px columns, label above value, last value in red.
2. Labelled case rows: three rows headed by fixed labels (situation, finding, change). Label column 118px, text 364px, 14px gap, hairline above each row with 14px padding, 18px between rows.
3. Clause list: marker column 72px, serif title 502px, explanation 602px, 22px vertical padding, hairline between rows.
4. Ledger table: head row of condensed labels over an ink rule; rows 53px tall with 14px padding; columns 43 / 406 / 480 / 247 with 16px gaps (year, client descriptor, question, practice).
5. Fee rows: name (serif 24) with duration caption beneath; description; right-aligned price (serif 22) with a qualifier caption beneath; outline button. A side note sits to the right of the heading and one fine-print line sits under the list.
6. Notes list: whole row is the link. Date 140px, serif title, reading time right-aligned, 20px padding.
7. Numbered steps: red numeral in a 28px column, one line of text, hairline above each, 49px pitch. Used beside the contact form to say what happens after sending.
8. Week-by-week timeline: "Week n" marker in a 112px column, text to the right, hairlines.
9. Before and after table: two right-aligned 84px numeric columns in serif 20; "before" in grey, "after" in ink.
10. Contents list with leaders: the chapters of the written deliverable, each line with a rule running to a right-aligned page or item marker.
11. Exhibit figure: 2px ink top rule, a label row ("Exhibit n" left, unit right), serif title, monochrome SVG chart, source line, highlighted takeaway. Exhibits are numbered across the page.
12. Limits list: what the firm does not do, in serif 19, same row construction.
13. Annotations: photo captions that name the place; a breadcrumb with position ("01 of 03"); "optional" beside a form label. There are no footnotes or superscripts.

## B6. Section separation and long-form readability

- Sections are separated by a full-width 1px light rule plus 72px to 108px of space on each side. No background alternation. The only tone changes are two off-white bordered exhibit panels and the dark footer.
- Inside a section the hierarchy is always: big serif heading with a short grey lede beside it, then an ink rule, then rows.
- Long form: heading in the left rail, text in a 704px column on the right, paragraphs of two to four sentences, 20px to 24px paragraph spacing, serif 24px sub-headings with about 50px above and 20px below. Body switches from grey to ink for articles. An "in short" box in the left rail gives three bullet conclusions before the reader starts.
- A case study is cut into fixed labelled parts rather than told as prose. Each part is three to six lines.
- One idea per row. Rows rarely exceed two lines at 1440.

## B7. Links and buttons

- Primary: ink rectangle, 3px radius, 38px tall (46px in the form), 14px side padding, light text. Hover turns it deep red.
- Secondary: transparent with a 1px ink outline, same size, 15px arrow icon, 10px gap. No measurable hover change on the container.
- Nav links: grey text; hover adds a light grey tint behind; the current page is ink with a 2px ink bar under it.
- Row links: the whole row is clickable; no hover change was detected.
- Inline links: text colour with a 1px light grey underline, 4px offset.
- Form: 48px fields, 1px grey border, white fill, 16px text, labels above in the condensed label style, two-column field grid, one textarea, native selects. A summary panel above the form carries a selection made earlier on the page.

## B8. Imagery and credibility

- Home: three documentary colour photographs (600x273, about 2.2:1, square corners, no filter), each beneath a chart and each with a caption naming the place; four small portraits (120x150, 4:5).
- How-we-work: no images at all. Note page: one 52x65 author portrait. Case page: one wide photo (1224x502) with a caption.
- Charts are flat SVG in greys and ink, one red bar for the key driver, hatching for a negative. Each has `role="img"` and a descriptive label.
- The pages stay credible without images through specifics: a founding year and an address in the first screen, the next available start date, clients described by sector, size and place rather than named, fixed prices with what is excluded, a clause list of commitments, a list of what they do not do, a source line under every chart, dated notes with reading time, and a plain account of what happens after the form is sent.

## B9. Motion (minimal, with evidence)

- No hero entrance. No parallax. No marquee. No CSS animations were running at rest.
- Scroll reveal on section blocks: opacity 0 to 1 and y 12px to 0. Sampled: 54% at 100ms, 82% at 200ms, 92% at 300ms, 98% at 460ms, complete at about 0.7s. Exponential ease-out, no overshoot.
- The reveal replays: blocks return to opacity 0 after leaving the viewport. In one capture an entire viewport was blank 600ms after a programmatic jump.
- Charts: bars grow with `scaleY` over 0.8s, `cubic-bezier(0.2, 0.7, 0.1, 1)`, about 90ms stagger; the line chart draws over 1.4s with the same curve.
- Hover transitions: 0.2s border-colour on the diagram cards; 0.25s transform on small icons.

## B10. DOM outlines of the four most distinctive components

Element roles are as built in the template. The right-hand notes say what we should use instead.

Fact rows

```
div  facts                     ink top rule (pseudo-element)          -> dl
  div  row                     flex row, gap 18                       -> div
    div > p   label            120px, condensed 600                   -> dt
    div > p   value            fills remainder, 15px grey             -> dd
```

Labelled case block

```
div  columns                   12-column grid, gap 36/24              -> article
  div  text column             5 columns
    div  meta                  year, descriptor, size (3 x p)         -> p or dl
    h3   question
    div  rows                  gap 18, padding-top 28                 -> dl
      div  row                 hairline above, padding-top 14
        div > p   label        118px                                  -> dt
        div > p   text         364px, inline b/span for emphasis      -> dd
    a    secondary button      label + arrow svg
  div  spacer                  1 column
  div  exhibit + photo column  6 columns, gap 28
    figure                     2px ink top rule
      p    label row           exhibit number / unit
      p    title               serif 19                               -> part of figcaption
      svg  role=img aria-label
      figcaption               source line + highlighted takeaway
    div  photo figure          img + caption p                        -> figure + figcaption
```

Clause list

```
div  clauses                   ink top rule                           -> ol
  div  clause                  flex row, gap 24, padding 22/0, hairline below   -> li
    div > p   marker           72px, condensed 600, red
    div  body                  flex row, gap 24
      div > h3  title          502px, serif 24
      div > p   text           602px, sans 17 grey
```

Ledger table

```
div  table                                                             -> table
  div  table head              flex row, gap 16, ink rule below       -> thead > tr > th scope=col
    div > p  x4                condensed 600 grey
  div  list                                                            -> tbody
    div  row                   flex row, gap 16, padding 14/0, hairline below   -> tr
      div > p  year            43px
      div  details             flex row (stacks to a column at 390)
        div > p  descriptor    406px, sans 15
        div > p  question      480px, serif 18
        div > p  practice      247px, sans 16 grey
div  more                      secondary button to the full list
```

At 390 the table head is dropped and each row becomes a 40px year column beside the three cells stacked with 6px gaps. Labelled case rows stack label above text with a 4px gap. Hero fact rows keep two columns.

## B11. Accessibility observations (do not inherit)

- Good: one `h1` per page and h1, h2, h3 in order on every page inspected; `header`, `nav`, `section`, `article`, `footer` and `figure` are used; charts carry text alternatives; form controls are wrapped in labels; fields are 48px with 16px text; no horizontal scroll at 390.
- No `main`, no skip link, empty `lang`.
- No list or table semantics: fact rows, clauses, steps and the ledger are all `div` and `p`. A screen reader gets no row or column context.
- Mobile "Menu" control is a `div`, not a `button`.
- Focus: browser default ring on links and nav. Only the diagram buttons have a designed ring (2px deep red, 2px offset).
- Contrast: body grey 6.0:1 and red markers 8.0:1 pass. Caption grey is 4.53:1 at 13px to 14px, which is on the limit. Input borders are 1.8:1 against the page and fail the 3:1 non-text requirement. Hairlines are 1.3:1, acceptable only because they are decorative.
- The sticky header is 90% opaque with no blur, so text ghosts through it while scrolling.
- Scroll reveals hide content until it enters the viewport and hide it again afterwards.
- The home page is 15,190px tall at 390, about 18 screens.
- The form includes about a dozen hidden honeypot inputs.

---

# Patterns worth adopting (ranked)

Each is to be rebuilt from scratch in our tokens. "Fit" says where it helps a technology consulting site that has no client logos, photos or statistics yet.

1. Two-weight rule system for every list: an ink rule opens, light hairlines separate rows, narrow label column first. Fit: services index, service detail scope and deliverables, careers listings, legal pages. It makes plain text look deliberate and needs no imagery.
2. Fact rows in the first screen (label and value pairs under a rule). Fit: home and about hero, using only facts confirmed in `src/content/company.ts` such as founding year, location and what the firm does. It replaces a logo strip or statistic band we cannot fill.
3. Three-voice type system: serif for claims and questions, sans for reading, condensed sans for labels and markers, with sizes that each have one job. Fit: site-wide. Gives hierarchy without colour or boxes.
4. Grey paragraph with the key phrase in ink. Fit: service descriptions and about copy. It guides skimming without bold blocks, and works where we have no numbers to enlarge.
5. One highlighter mark per page, on the two or three words that carry the promise. Fit: h1 of home and each service page. Low cost, strong signature. Keep to one per page plus at most one highlighted takeaway.
6. Numbered commitments list (marker, serif statement, one-sentence explanation). Fit: "how we work" and engagement model. Commitments are verifiable promises, so they substitute for testimonials.
7. Labelled case rows (situation, what we did, what changed) with anonymised descriptors. Fit: client history that can be described by sector and size where naming is unconfirmed. Carries a `confirm` note in content until verified.
8. Margin's centred hero skeleton: floating pill nav, two-line serif headline with the accent phrase as the second line, 24px rhythm, CTA, media block peeking above the fold at about 0.68 vh. Fit: home hero option. The media block can hold a designed artefact instead of a photograph.
9. A miniature of the deliverable as the hero's proof object (Margin's card). Fit: home hero and service pages. A typeset sample of an assessment, roadmap or checklist shows the work without photos or logos. Content must be illustrative and clearly not a client's.
10. Staggered load at 100ms steps with one shared ease-out, and a media block that scales 0.92 to 1.0 over the first 390px of scroll. Fit: home hero only. Both are transform and opacity and can be switched off under reduced motion.
11. "What happens next" numbered steps beside the contact form. Fit: contact page. Reduces form anxiety with no proof assets needed.
12. Left-rail heading with a 7-column text column and an "in short" summary box. Fit: service detail, insights articles, legal pages.
13. Whole-row list links with date, serif title and a right-aligned meta value. Fit: insights index, careers.
14. A "what we do not do" list. Fit: about or how-we-work. Scope limits read as honesty and cost nothing to substantiate.
15. Figure convention (numbered exhibit, rule, title, source line, one-sentence takeaway). Fit: later, when we have diagrams such as an architecture sketch or a delivery timeline. Not for invented data.

# Patterns to avoid

1. A CTA styled as a text field that is not an input (Margin). Use a real button, or a real field with a label.
2. Per-character headline spans and blur-in (Margin). Blur is outside our transform and opacity rule and the span-per-letter markup harms assistive reading. Animate words or lines with opacity and y, and keep the full string as one accessible name.
3. Body copy over the illustration (Margin). Keep art out of the text column or behind a solid ground.
4. Fake client wordmarks, a result statistic band and priced tiers shown as proof (both templates). We have no confirmed logos or numbers; rule 9 forbids placeholders that look real.
5. A marquee with no pause control (Margin).
6. Reveals that hide content again after it leaves the viewport, or that leave content at opacity 0 until script runs (Kvist). Reveal once, keep a no-script and reduced-motion state that is fully visible.
7. Tables, definition rows and ordered steps built from `div` and `p` (Kvist). Use `table`, `dl` and `ol`.
8. Default browser focus rings (both). Specify a visible ring token and apply it everywhere.
9. Menu toggles built as `div` (both). Use `button` with `aria-expanded` and `aria-controls`.
10. Skipped heading levels inside decorative cards (Margin). Card titles inside a hero should not be headings, or should follow the order.
11. A semi-transparent sticky header with no blur and no solid ground (Kvist). Text shows through.
12. Low-contrast states: 50% opacity for struck or secondary text (Margin, about 3.6:1), caption grey at the 4.5:1 limit at 13px (Kvist), input borders under 3:1 (Kvist).
13. Article measure above 75 characters (Kvist reaches 83). Cap our long-form column near 68ch.
14. Very long single-column mobile pages (Kvist home is about 18 screens at 390). Shorten or collapse secondary lists on small screens.
15. Missing `main`, skip link and `lang` (both).

# Not measured

- Exact easing functions on Margin: the curve is inferred from sampled values, not read from source.
- Screen reader output for either site, including the split headline.
- Breakpoints between 390 and 1440, and where each layout switches.
- Kvist inner-page type sizes at 390, the open state of the question diagram, form validation and error states, and the secondary button's arrow movement on hover.
- Variable font axes in use (optical size, grade), and dark mode behaviour.
- The cause of the blank viewport seen once on a Kvist inner page after a programmatic scroll.
