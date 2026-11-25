# Reference study: "Verity Advisory" consulting template — structure and component flow

Ticket: HS-025. Date: 2026-11-24. Audience: hs-cdo (to specify an original implementation), hs-cmo, hs-pm.

Source: live Framer preview `https://elegant-work-811519.framer.app/`, inspected with Playwright (system Chrome) at 1440x900 and 390x844. 19 URLs crawled, DOM outlined on 10 page types, interactions probed, 14 screenshots viewed and deleted.

Ground rules applied in this document:

- This records **patterns, structure, content slots and behaviour**. No template code, copy, images, fonts or exact colour values are stored in the repo. Colours are described by role ("deep navy", "warm off-white", "muted gold accent"); type by class ("high-contrast display serif", "neutral grotesque sans").
- All of the reference's clients, people, numbers and quotes are fictional template filler. Nothing in it is evidence of anything. Wherever it uses a proof asset, section 9 names an honest substitute we can actually ship (CLAUDE.md rule 9).
- Pixel values are measurements of the reference at 1440 wide, given so the proportions can be understood; they are not a spec. Our tokens remain the only source of values (rule 5).
- Measurement caveats: the contact form POST was intercepted locally and answered with a fake 200, so the success state is what the page shows on a 2xx, not a real submission. The preview serves an unbundled build (about 400 script requests per page), so load-performance figures are not representative of a published Framer site.

---

## 1. Site map

Primary nav: Services, Case studies, About, Insights + one button (book a call → `/contact`). Footer repeats the four links, lists offices and contact details, and has three social icons. There are **no legal pages** (no privacy, no terms) and no careers section.

| URL pattern | Count | Purpose |
|---|---|---|
| `/` | 1 | Whole argument in one scroll: claim → proof → offer → method → evidence → voice → thinking → ask |
| `/services` | 1 | Index of six practices as cards, plus a general FAQ about working with the firm |
| `/services/[slug]` | 6 | One practice: name, one-sentence promise, cover image, short overview with a sticky "focus areas + talk to a partner" card, two case cards, CTA |
| `/cases` | 1 | Index of four case-study cards |
| `/cases/[slug]` | 4 | One case: sector + client, title, summary, cover, two big result tiles, situation / action / impact narrative, two more cases |
| `/about` | 1 | Founding statement, team photo, three principles, four partner portraits, three offices, CTA |
| `/insights` | 1 | Index of three article cards |
| `/insights/[slug]` | 3 | Centred article header, cover, 720px prose column, "next article" link |
| `/contact` | 1 | Two columns: heading + direct contact details + photo; form card |
| any unknown path | — | Branded 404 (real HTTP 404), two buttons |

Every page except Contact, 404 and articles ends with the same CTA card. All three detail templates are visibly CMS-driven: identical section order and near-identical body text across instances with a few fields swapped. The six service details are all exactly the same height (3557px), which shows how thin the per-service content is.

---

## 2. Global layout system (as observed)

- Content width 1280 inside a 1440 viewport (80px each side: 40px section padding + 40px container inset). Mobile gutter 20px.
- Section rhythm: 120px bottom padding per section on desktop, **0 top padding** (each section's spacing belongs to the one before). Mobile 72px. Dark bands use 96px top and bottom (64px mobile).
- Three surfaces only: warm off-white page, white cards, deep-navy bands (stats band, offices band, CTA card, footer, hovered service card). One accent (muted gold) used for: primary button, eyebrow marker, index numerals, category tags, open FAQ icon, chart line.
- Type scale at desktop → mobile: h1 88 → 46; inner-page h1 64 → 38; h2 48 → 32; card title 28; lead 18; body 15; meta 13; eyebrow 12 uppercase, tracked, semibold. Display face is weight 400 throughout; hierarchy comes from size and face contrast, not weight.
- Radii: buttons 6, cards 10, media 12, CTA card 14, pills/icons full.
- Section header pattern, used identically nine times: eyebrow (small dot + 1-3 uppercase words) → h2 (3-8 words, max width 760) → optional lead; when the section has an index page, an outline "All X" button sits at the right end of the same row, bottom-aligned with the h2.

---

## 3. Page-by-page section lists

Notation: `desktop grid / mobile grid`. Word counts are the observed lengths.

### 3.1 Home (`/`, 7065px desktop, 11055px mobile)

| # | Section | Job in the buyer's journey | Component | Layout (desktop / mobile) | Content slots |
|---|---|---|---|---|---|
| 0 | Header | Orientation, one persistent ask | Nav | Logo left, 4 links centred, button right; 76px, sticky, translucent with blur / logo + 44px menu button | 4 links of 1-2 words; CTA 3 words |
| 1 | Hero | State the claim and who it is for; offer the action before any scrolling | Hero with media + data card | Two equal columns (608 + 608, gap 64) / stacked, text first | Eyebrow 4 words; h1 8 words on 4 lines; lead 19 words (max 520px); primary button + outline button; trust line = 5 star icons + 8 words with two numbers; right: portrait-ish photo (608x640) with a floating chart card overlapping its lower-left edge |
| 2 | Client strip | "Others like me already trust them" | Logo ticker | Centred 4-word label, then one row of 8 names scrolling left / same | Names set as **text in the display face** (no logo images), 1-3 words each |
| 3 | Impact band | Quantified proof immediately after the claim | Stat band (dark) | Eyebrow + h2 (8 words), hairline, then 4 equal columns / 2x2 | 4 stats: value (72px display, counts up) + label 2-4 words |
| 4 | Services | The offer: scannable, each card a door | Section header with index link + service card grid | 3x2 cards, 416x380, gap 16 / 1 column | Header: eyebrow 3 words, h2 5 words, "All services". Card: index numeral, circular arrow button, title 1-4 words, body 9-14 words, tag line of 3 terms joined by middots |
| 5 | Approach | Method: "this is how it will go", lowers perceived risk | Sticky intro + step list | 460 sticky left column + 740 right column of steps / stacked, not sticky | Left: eyebrow, h2 of 3 one-word sentences (which name the steps), lead 21 words, dark button to About. Right: 3 steps, each = huge numeral (72px accent), one-word title (48px), body 14-18 words (max 560px), separated by hairlines |
| 6 | Case studies | Evidence for the stats | Section header with index link + case cards | 2 columns, 628 each / 1 column | 2 cards: 628x400 image, result chip overlaid bottom-left (value 1-2 words at 48px + label 2 words), meta row (sector tag · client), title 6-8 words |
| 7 | Testimonial | A named senior voice confirms it | Single quote with portrait | 420x520 portrait left + quote right / stacked | Quote icon, quote 31 words at 40px display, name, role + company |
| 8 | Insights | "They think about my problems" (expertise, recency) | Section header with index link + post cards | 4-column grid holding 3 cards (a visible empty slot) / 1 column | Card: 302x280 image, category tag + date, title 7-10 words, read time |
| 9 | CTA card | The ask, restated with the objection removed | CTA band | Rounded dark card inset in the page: text left (640), buttons bottom-right / stacked | h2 5 words (64px), body 17 words (states duration, who you speak to, and what the call is not), primary + light secondary button |
| 10 | Footer | Navigation, reassurance of substance | Footer | Brand block (420) + 3 link columns (200 each); rule; legal line + socials; giant clipped wordmark / stacked | Tagline 7 words, button, columns of 3-4 items, copyright |

### 3.2 Services index (`/services`, 3109px)

1. **Page hero** (text only): eyebrow 1 word, h1 5 words (same line as the home services h2), lead 17 words (max 600px). Left-aligned, no media.
2. **Service card grid**: the same six cards as home, 3x2 / 1 column.
3. **FAQ** (objection handling): left 420px column with eyebrow, h2 3 words, lead 10 words and a primary button; right 796px accordion of 4 questions (5-6 words each, answers 14-18 words). First item open by default.
4. **CTA card** (primary button only on inner pages).

### 3.3 Service detail (`/services/[slug]`, 3557px)

| # | Section | Job | Slots |
|---|---|---|---|
| 1 | Header | Name the practice and its promise | Back link ("← All services"), index numeral, h1 = practice name (1-4 words, 88px), promise sentence 9-14 words set large (40px display, max 900px). No CTA here |
| 2 | Cover | Atmosphere | One 1280x560 photo |
| 3 | Overview + aside | Explain, and keep the ask in view | Left 848px: h2 "what we do" + 33-word paragraph; h3 "questions we answer" + 25 words (three questions run together as prose); h3 "how we work" + 15 words. Right 360px **sticky card** (top 110px): eyebrow, the 3 focus areas as an h3, 15-word reassurance, full-width primary button. On mobile the card drops below the prose and is not sticky |
| 4 | Related cases | Proof next to the offer | Eyebrow, h2 3 words, 2 case cards (the same two on every service) |
| 5 | CTA card | Ask | Shared |

There is no process, no deliverables list, no FAQ and no cross-links to other services on the detail page.

### 3.4 Case studies index (`/cases`, 2913px)

Page hero (eyebrow, h1 5 words, lead 13 words noting that names and numbers are shared with permission) → 2x2 case-card grid (row gap 64) → CTA card. No filters.

### 3.5 Case study detail (`/cases/[slug]`, about 3560px)

1. **Header**: back link, meta row (sector tag · client name), h1 6-8 words (64px, max 1000px), summary 15 words.
2. **Cover**: 1280x600 photo.
3. **Results**: 2 dark tiles side by side (628 each) / stacked; each = value (88px, accent colour) + label 3-4 words.
4. **Story**: centred 760px prose column: situation (h2 + 23 words), what we did (h2 + 32 words), a sub-point (h3 + 25 words), impact (h2 + 13 words). About 95 words total.
5. **More cases**: eyebrow, h2, 2 case cards.

No CTA card, no pull quote, no named team, no "services used" links on this template.

### 3.6 About (`/about`, 4316px)

1. Page hero: eyebrow, h1 5 words, lead 28 words (founding year, who founded it, why).
2. Full-width photo 1280x620.
3. **Values**: eyebrow, h2 5 words; 3 white cards (416 wide) / 1 column: big accent numeral (72px), title 2-4 words, body 14-17 words.
4. **Partners**: eyebrow, h2 6 words; 4 portrait cards (305x380 image, name, role 2 words) / 2x2. No bios, no links.
5. **Offices** (dark band): eyebrow, h2 4 words; 3 columns: city at 48px + street address / 1 column.
6. CTA card.

### 3.7 Insights index and article

- Index (1844px): page hero → 3-column post-card grid → CTA card. No categories filter, no pagination.
- Article (about 2500px): **centred** header (back link, category · long date · read time, h1 7-10 words at 64px, standfirst 20 words, author name as plain text) → 1280x600 cover → 720px prose column (intro 24 words, 3 headed sections of 16-19 words each; about 75 words in total) → a single "next article" text link. No author card, share links, related posts or CTA.

### 3.8 Contact (`/contact`, 1719px)

One section, two columns (560 + 640, gap 80) / stacked with info first.
- Left: eyebrow, h1 5 words (64px), lead 20 words (what to tell us + response-time promise), hairline, email at 28px display, phone, one-line address, a 560x260 photo.
- Right: white form card (padding 40): h2 6 words, form, 12-word reassurance line under the button (response time + confidentiality).
- No CTA card (the page is the ask).

### 3.9 404

Centred: "404" at 120px in the accent colour, a 6-word wry headline at 64px, 18-word lead, primary "home" + outline "services" buttons. Header and footer present.

---

## 4. How the argument is sequenced

### Home

| Stage | Section | Mechanism |
|---|---|---|
| Claim + audience | Hero | One sentence about the buyer's outcome, not the firm. The eyebrow carries the category so the h1 does not have to |
| Instant proof | Hero trust line, chart card, client strip | Three small proof signals inside or just under the first viewport |
| Hard proof | Impact band | Four numbers on the first dark surface: the first change of surface is spent on proof |
| Offer | Services | Six doors. Arrives only **after** the reader has reasons to care |
| Process / risk | Approach | Three verbs; the left column states a duration and a deliverable, converting "consulting" into a bounded commitment |
| Evidence | Case studies | The result number is on the image itself, so it survives skimming |
| Social voice | Testimonial | One quote, large, with photo, name and title; echoes a case-card number |
| Expertise | Insights | Recent dated articles |
| Ask | CTA card | Repeats the action and pre-empts the objection (short, senior, not a pitch) |

Explicit **problem** framing is absent: the page never describes the buyer's pain; it goes straight from claim to proof. Explicit **objection handling** (FAQ) is also absent from home; it lives on the services index, and partly inside the CTA body copy. The primary action appears five times (header, hero, mid-page secondary links to detail, CTA card, footer), always with the same three-word label and the same destination.

What makes it feel strong is less the content than the **cadence**: no two adjacent sections share a layout (split, ticker, dark 4-up, 3x2 grid, sticky split, 2-up media, quote, 3-up media, inset card), each with one idea and under about 60 words.

### Service detail

Header promise → cover → overview with the ask pinned beside it → two cases → CTA card. The only structural device that moves the reader to a call is the **sticky aside**: the "talk to a partner" button stays in view for the whole reading portion, then the page closes with the CTA card. The page is short (three paragraphs) and leans entirely on case cards for persuasion. Our service template is already deeper (capabilities, engagement steps, outcomes, FAQ, related services); what it lacks is the persistent ask and any visual moment.

---

## 5. Component inventory

Proof dependency: **none**, **soft** (works with facts we can confirm), **hard** (meaningless without real client assets).

### 5.1 Header / nav
```
nav (sticky, translucent + backdrop blur, bottom hairline)
  bar
    brand: link > mark (small rotated square) + wordmark
    links: 4 text links
    actions: dark button with arrow icon
```
- States: link hover = colour shift to accent over 0.2s; no active-page indicator (`aria-current` absent). Button hover inverts fill.
- Mobile variant: bar with brand + 44px square menu button; opening **expands the bar in place** (68 → 329px) pushing no overlay: 4 links stacked + button, icon swaps to a close cross. No scroll lock, no dialog semantics; the toggle is a `div` with `tabindex=0` and an aria-label that switches between open/close, without `aria-expanded`. Link rows are only 19px tall.
- Every page. Proof: none.

### 5.2 Hero with media and data card (home only)
```
section
  intro: eyebrow > h1 > lead > actions(primary, outline) > trust(stars + line)
  visual: rounded photo (zoomed 1.1x, clipped) + absolutely positioned chart card overlapping its left edge
```
- Proof: **hard** for the trust line (star icons + client and country counts) and for the chart (a client-outcome metric). Without them the hero is a plain split with a stock photo. See section 6 for the chart and section 9 for substitutes.

### 5.3 Page hero (inner index pages)
`section > eyebrow > h1 > lead`. Text only, left-aligned, generous top padding (88px). Services, Cases, About, Insights. Proof: none.

### 5.4 Detail header
`back link > meta (numeral or tag · client or date) > h1 > summary`. Left-aligned on service and case; centred on article. Followed by a full-width cover image on all three. Proof: none (cover image is decorative).

### 5.5 Client strip (ticker)
```
section > label (centred, uppercase) > ticker > ul > li x8 (duplicated copies aria-hidden) > name in display face
```
- Continuous leftward marquee at about 40px/s, slows to about 16px/s on hover, pauses off-screen. No edge fade mask.
- Proof: **hard**. Without confirmed client names there is nothing to show; an empty strip must not render.
- Flaw: each name is an `h3`.

### 5.6 Stat band
```
section (dark) > heading(eyebrow, h2) > stats grid x4 > stat(value span, label p)
```
- Value counts up from about 70% of the final value over about 1.2s when scrolled into view. Hairline above the row. 4 / 2x2.
- Reused in spirit by the Offices band on About (same dark surface, big display text + small label, 3 columns).
- Proof: **hard** as built (value created, engagements, retention, countries).

### 5.7 Section header with index link
`header row > heading(eyebrow(dot + label), h2[, lead]) + outline button "All X" with arrow`. Home x3 (services, cases, insights); without the button on eight other sections. Proof: none.

### 5.8 Service card
```
item > a (whole card is the link; white, radius 10, padding 32, fixed 380 height, space-between)
  top: index numeral (accent) + circular outlined arrow button (44px)
  text: h3 title > body > tag line
```
- Hover: the whole card inverts to the dark surface, title turns light, arrow circle fills with the accent and the arrow rotates 45deg (diagonal → horizontal). Implemented as a variant swap with a spring, not CSS.
- About 150px of deliberate empty space between the top row and the text gives the card its calm.
- Home, Services index. Proof: none.

### 5.9 Approach (sticky intro + steps)
```
section > container (2 cols)
  intro (position: sticky; top 120): heading(eyebrow, h2, lead) + dark button
  steps: step x3 > numeral (72px accent) > h3 (48px) > body
```
- Each step fades up independently on scroll. Mobile: stacked, not sticky, numerals 46px.
- Home only. Proof: none, **but** the lead makes a duration promise; ours needs sponsor confirmation of the engagement steps (currently a `confirm` item).

### 5.10 Case-study card
```
item > a
  media (radius 10, fixed 400 height) > image + result chip (absolute bottom-left; translucent light panel: value + label)
  meta: sector tag (accent, uppercase) · client name
  h3 title
```
- Hover: image scales to 1.05 inside the clipped frame. Nothing else changes.
- Home, Cases index, Service detail, Case detail ("more"). Proof: **hard** (result number, client name, photo).
- Flaw: the chip value is an `h2` nested inside the card whose title is an `h3`; long values wrap badly in the chip.

### 5.11 Result tiles (case detail)
`grid x2 > tile (dark, radius 12, padding 32) > value (88px accent) + label`. Proof: **hard**. Flaw: each value is an `h1` (three h1 elements on the page).

### 5.12 Testimonial
```
section > container (2 cols)
  media: portrait (420x520, radius 12)
  quote: icon > p (40px display, words wrapped in spans) > author(name, role)
```
- Scroll-linked word reveal: each word goes from 15% to 100% opacity as the block travels up the viewport (11 of 31 words lit when the block's bottom enters, all lit by the time it reaches the top).
- Home only. Proof: **hard** (named person, title, company, photo, consent). No `blockquote`/`figure`/`cite` semantics.

### 5.13 Insights (post) card
`item > a > media (280 high) > meta (category tag + date) > h3 title > read time`. Hover: image scale 1.05. Home (4-col track), Insights index (3-col). Proof: soft (needs real articles, which is content effort rather than client proof).

### 5.14 Values card
`card (white, radius 8, padding 32) > numeral (72px accent) > text(h3, body)`. About only. Proof: none.

### 5.15 Team card
`card > media (305x380 portrait) > name > role`. 4 / 2x2. About only. Proof: **hard** (real people, owned photography).

### 5.16 Offices band
Dark band, 3 columns: city (48px display) + address line. Also echoed as a footer column of city names. Proof: soft (confirmed addresses from `company.ts` only).

### 5.17 FAQ accordion
```
section > container (2 cols)
  intro: heading(eyebrow, h2, lead) + primary button
  questions: item x4 (hairline between)
    question row: h4 + circular icon (plus; filled accent with minus when open)
    answer: p (indented right 60px)
```
- States: Open / Closed variants. Multiple items can be open at once. Height animates (88 → 126px, spring, about 0.3s); icon fill fades in.
- Services index only. Proof: none.
- Flaw: items are plain `div`s with a click handler: **no button, no tabindex, no `aria-expanded`; not reachable or operable by keyboard**.

### 5.18 Sticky aside card (service detail)
`aside card (white, radius 12, padding 28, sticky top 110) > eyebrow > h3 (focus areas) > reassurance p > full-width primary button`. Proof: none.

### 5.19 CTA card
```
section > card (dark, radius 14, padding 64, subtle radial gradient lighter at the top-right corner)
  text: h2 (64px) > body
  actions: primary [+ light secondary on home]
```
- An **inset rounded card on the page surface**, not a full-bleed band, so it reads as an object distinct from the dark footer directly below. Fades up as one block. Home, Services (index + detail), Cases index, About, Insights index. Proof: none.

### 5.20 Footer
```
footer (dark)
  top: brand(logo, tagline, primary button) + columns x3 (label in accent + links)
  bottom: rule, copyright, social icons x3
  wordmark: the brand name fitted to the full container width, very low contrast, clipped at the bottom edge
```
Proof: none (offices column soft). Flaw: social icon links have no accessible names.

### 5.21 Buttons
Four fills: Primary (accent fill, dark label), Dark, Outline (hairline border), Light (white, on dark). All: 47px high, radius 6, 14px semibold label, optional 15px diagonal-arrow icon. Hover: fill goes dark (outline's label turns light) and the arrow rotates 45deg. The arrow is absent on secondary buttons that sit beside a primary.

### 5.22 Contact form — see section 7.

### 5.23 Article prose
720px column, h2 34px / h3 24px in the display face, 18px body, about 48px between blocks. Same prose styling as the case "story" (760px) and the service overview (848px).

---

## 6. Hero data card (the chart)

- **Built as** a small code component: a DOM card containing one inline `svg`. Not an image.
- **Card**: about 360x250 at desktop (290x220 on mobile), absolutely positioned so it overlaps the photo's left edge by about 40px and sits in its lower half; white at about 88% opacity with a 14px backdrop blur, radius 14, one large soft shadow. On mobile it sits fully inside the photo.
- **Contents**: header row with an uppercase 3-word metric label and a headline delta (40px display, e.g. a percentage); a small period label on the right; the SVG; a row of seven x-axis tick labels as plain spans.
- **SVG**: `viewBox 0 0 400 170`, `preserveAspectRatio="none"`; three horizontal gridlines; one area path filled with a vertical gradient of the accent (about 55% → 0% opacity); one line path (2.5px, round caps, `vector-effect: non-scaling-stroke`, `pathLength=1`); one end-point circle (r=5). Seven data points, straight segments, gently accelerating upward.
- **Animation** (on load, once): the line draws via `stroke-dasharray` 0 → 1 from about 0.8s to 2.3s (ease-out); the area fades in from about 1.5s to 2.6s; the end dot springs in (scale 0 → about 1.28 → settle at 1) at about 2.3s. The headline number does not count. The card itself fades up with the whole visual column.
- **Accessibility**: no `role="img"`, no title/description, no text alternative for the trend; tick labels are read as loose text.
- **Honesty**: the chart asserts a client financial outcome. We cannot ship an outcome chart. Substitutes in section 9.

---

## 7. Forms

One form (Contact). Framer native form posting to a hosted endpoint.

| Field | Type | Required | Notes |
|---|---|---|---|
| Name | text | yes | placeholder is an example name |
| Work email | email | yes | placeholder example address |
| Company | text | no | |
| Company size | select, 4 options | no | first option preselected (no empty "choose" option) |
| Topic | select, 6 options (5 practices + other) | no | first option preselected |
| Decision / situation | textarea, 140px | no | label is phrased as a question to the buyer; placeholder asks for situation and timeline |
| Submit | button, full width, 53px | | |

- Layout: rows of two fields (gap 14) then full-width fields, vertical gap 16; label (13px, muted) above each input; inputs 54px high in a white box with a hairline border, radius about 8. One column on mobile.
- Each control is wrapped in a `label` element (implicit association); no `id`/`for`, no `autocomplete` attributes.
- **Validation**: native browser validation only. Empty submit focuses the first invalid field and shows the browser bubble; malformed email shows the browser's message. No inline error text, no error styling on the field, no `aria-invalid`, no live region, no error summary.
- **Focus**: the focused input's border changes to the accent colour; `outline: none`.
- **Pending**: the button turns dark and its label disappears briefly (no spinner or text observed).
- **Success** (on 2xx): the **button itself becomes the confirmation**: dark fill, one-sentence thank-you with the response-time promise and a small check icon. The form stays in place with the entered values; nothing is cleared, focus does not move, nothing is announced.
- **Error state**: not exercised (would require a failing endpoint); the component exposes Default/Success variants only in what was observed.
- Spam: 11 visually hidden decoy inputs (tabindex -1, aria-hidden). Two of them reuse the real field names.
- No consent checkbox or privacy link (and the site has no privacy page).

Our `ContactForm` spec (pages.md section 9) is already stronger on every axis: error summary, per-field errors, live region, focus management, consent, a real success panel. Worth borrowing: the **buyer-phrased message label**, the **reassurance line under the submit**, the **form-in-a-card beside large direct contact details**, and "Company size" as an optional qualifier if hs-pm wants it.

---

## 8. Motion inventory (brief)

| What | Trigger | Properties | Timing |
|---|---|---|---|
| Hero h1 | page load | per-word: opacity 0 → 1, y 28 → 0 | staggered, about 0.6s each |
| Hero eyebrow, lead, buttons, trust line, visual column | page load | opacity, y 24 → 0 | staggered after the h1 |
| Hero photo | static | scale 1.1 inside clipped frame (no scroll parallax measured) | — |
| Chart line / area / dot | page load | stroke-dasharray; opacity; scale spring | 0.8 – 2.7s (section 6) |
| Client ticker | continuous | translateX | about 40px/s; about 16px/s on hover; paused off-screen |
| Section headings, approach steps, testimonial portrait, CTA card | in view | opacity 0 → 1, y 24 → 0 | about 0.5s ease-out; **replays** each time the element re-enters (resets to 0 when it leaves) |
| Stat values | in view | number count-up from about 70% | about 1.2s, decelerating |
| Testimonial words | scroll-linked | per-word opacity 0.15 → 1, y 10 → 0 | tied to scroll position |
| Service card | hover | background, text colour, arrow fill, arrow rotate 45deg | spring, about 0.3s |
| Case / post card | hover | image scale 1 → 1.05 | about 0.4s |
| Buttons | hover | fill colour, arrow rotate 45deg | about 0.2 – 0.3s |
| Nav links | hover | colour | 0.2s |
| FAQ item | click | height, icon fill | spring, about 0.3s |
| Mobile menu | tap | bar height | about 0.3s |
| Sticky elements | scroll | approach intro (top 120), service aside (top 110), header (top 0) | CSS sticky |

Not animated: card grids themselves (service, case and post cards are visible immediately; only the heading above them reveals), footer, page transitions. Only transform and opacity are animated except the FAQ height and colour changes.

---

## 9. Accessibility and performance observations (do not inherit)

**Accessibility**

1. Heading order is broken on every page. Home's outline runs h1 then eight h3 (ticker names) before the first h2; stat-like values are headings (h2 result chips inside h3 cards, h1 result tiles: three h1 on case pages, two on the 404); FAQ questions are h4 directly under an h2.
2. FAQ accordion is mouse-only (no button, no keyboard access, no expanded state).
3. Mobile menu toggle is a `div` with no `aria-expanded`; menu link rows are 19px tall (below any touch-target minimum); no focus management.
4. No skip link, no `main` landmark, `html` has no `lang`.
5. Focus: only the browser default ring on links (1px auto); inputs remove the outline and rely on a border colour change alone.
6. Contrast: the muted-gold accent used as **12px text** (index numerals, category tags, footer column labels on light surfaces) measures about 2.9:1 on the off-white page and about 3.1:1 on white: fails AA. It passes only as large display text or as a fill behind dark text (about 5.6:1). Muted grey body text passes (about 5.2:1 on light, about 6.5:1 on dark).
7. No `prefers-reduced-motion` rule was found in the stylesheets; under reduced-motion emulation below-fold content still starts at opacity 0. Reveal content is invisible until JavaScript runs and the element intersects (full-page captures show blank bands where headings, steps and the CTA card should be). The ticker has no pause control.
8. Testimonial has no quote semantics; chart has no text alternative; footer social links have no accessible names; nav has no current-page state.
9. Form: native bubbles only, no persistent error text (section 7); selects default to the first option so "no answer" cannot be expressed.
10. Image alt text is present on every image (stock-library captions, descriptive but not purposeful).

**Performance**

1. LCP element on home is the hero photo. Images are served as AVIF with responsive widths, but the hero is not lazy/priority-differentiated from the six other home images, all of which load eagerly; largest single image about 330 kB decoded.
2. Three font families load (display serif, body sans, plus a full variable UI sans of about 97 kB that appears to be used only by the form/chart code components): about 215 kB of fonts. One family too many.
3. Fixed-height cards with `space-between` (service card 380px) hold up only while copy stays within about 14 words; longer titles wrap into the tag line.
4. The insights row on home uses a 4-column track with 3 items, leaving a visible hole at desktop.
5. CLS measured about 0.01 (fine). No JSON-LD and no Open Graph image on any page; canonical and meta description present.
6. All section spacing is bottom-only padding, so removing a section (as we must when proof is unconfirmed) leaves the rhythm intact: a property worth keeping.

---

## 10. Our current structure, for comparison

Components in `src/components/sections/`: CapabilityList, CtaBand, EmptyState, Eyebrow, FactList, FaqList, FeatureList, Hero, Horizon (HorizonField/HorizonRule), JobList, LegalBody, PageHeader, ProcessSteps, Prose, SectionHeading, ServiceGrid, SplitStatement, Timeline. Also `layout/` (Container, Grid, Section, SiteHeader, HeaderFrame, NavLinks, MobileMenu, SiteFooter, Wordmark), `forms/` (ContactForm, ApplicationForm, FormField, FormParts, FormStatus), `motion/Reveal`, `ui/` (button, card, badge, arrow, arrow-link).

What we render today:

- **Home** (`src/app/page.tsx`): Hero (text + horizon field) → SplitStatement (problem) → HorizonRule → SectionHeading + FeatureList 3-col numbered (what we do) → stone: SectionHeading split + ServiceGrid cards + ArrowLink → [hidden until confirmed: way of working, FeatureList 2-col] → [hidden: history SplitStatement] → [proof band renders nothing] → CtaBand.
- **Service detail** (`src/app/services/[slug]/page.tsx`): PageHeader (eyebrow, h1, intro, CTA) → capabilities FeatureList 2-col → [hidden until confirmed: engagement ProcessSteps] → stone: outcomes CapabilityList → FAQ (heading cols 1-4, FaqList cols 5-12) → stone: related ServiceGrid → CtaBand.

Structural differences in one line: ours is **text-and-rule only** (every section is a heading plus a list on paper or stone), has a real problem statement and deeper service pages, and is accessible by construction; the reference has **nine distinct section shapes**, a visual in the first viewport, dark/light surface changes mid-page, and an ask that stays in view, but is thin on substance and built on proof we do not have.

### Gap table

| Reference component / section | Our nearest component | What is missing or weaker in ours |
|---|---|---|
| Hero with media + floating data card | `Hero` + `HorizonField` | No second column, no object to look at in the first viewport, no trust line. Ours is one text column over a line graphic |
| Trust line under hero CTAs | — | No slot for a single confirmed fact (e.g. years operating) beside the CTAs |
| Client strip (ticker) | — (proof band renders nothing) | No component. Blocked on confirmed clients |
| Stat band on a dark surface | `FactList`; proof band spec in pages.md 4.6 (stone, hidden) | No large-numeral stat component built; no mid-page ink band at all, so the page has no surface contrast until the CtaBand |
| Section header with right-aligned index link | `SectionHeading` (`split` puts a lead on the right) | No action slot; our "All services" link sits below the grid as a separate ArrowLink |
| Service card (numeral, arrow button, title, body, tag line; full inversion on hover) | `ServiceGrid` cards | No tag line of 3 focus terms; hover is a thin bar + arrow nudge, so cards read as list rows rather than objects; no fixed-height breathing space |
| Approach: sticky intro + large numbered steps | `ProcessSteps` (row of N columns at lg) | No sticky two-column variant; numerals at h2 size rather than display scale; hidden on home today pending confirmation |
| Case-study card with result chip | — | No component, no content type, no `/cases` route |
| Case detail (result tiles + situation/action/impact) | `Prose` | No template |
| Testimonial with portrait and word reveal | — | No component. Blocked on a real, consented quote |
| Insights card / index / article | `Prose` only | No content type or routes |
| Values cards with oversized numerals | `FeatureList numbered` | Numerals at eyebrow size on a flat list; no card surface, less presence |
| Team portraits | — (pages.md: no headshots at launch) | Deliberately absent; text-only ruled list is the planned fallback |
| Offices band | `FactList` | Plain definition rows; no display-scale treatment |
| FAQ: intro column with CTA + accordion | `FaqList` in a 4/8 grid | Ours is semantically better (native details). Missing: lead text and a CTA button in the left column; open-state affordance is a small chevron only |
| Sticky aside card with CTA on service detail | PageHeader CTA only (sticky aside exists only in the careers-detail spec) | The ask scrolls away after the header; nothing keeps it in view through capabilities, outcomes and FAQ |
| Cover image on detail pages | `HorizonField compact` | No imagery slot anywhere (by decision; needs owned or generated-in-house visuals) |
| CTA as an inset rounded card with two buttons and objection-removing body | `CtaBand` (full-bleed ink) | Ink band merges visually with the ink footer (we separate with a rule); body copy slot exists but service pages pass none |
| Footer: brand block with CTA + giant wordmark | `SiteFooter` | No CTA button in the footer; no large closing brand moment (we have the horizon field instead) |
| Contact: big direct details + form card + reassurance line | `ContactForm` + FactList aside | Ours is functionally stronger. Missing: reassurance line under submit; email/phone given display-scale prominence |
| Button with rotating arrow, 4 fills | `ui/button`, `arrow-link` | Compare hover feedback; ours is quieter |
| Mobile menu expanding in place | `MobileMenu` (sheet) | Ours is stronger (dialog semantics per spec); nothing to adopt |
| Hero word-stagger, count-up, scroll-linked quote | `Reveal` (opacity + y, stagger) | No count-up or scroll-linked primitive. By our spec hero text does not animate (LCP), which is the right call |
| 404 with oversized numeral | `EmptyState` + horizon | Equivalent |
| Legal pages | `LegalBody`, `Prose` | Reference has none; ours is ahead |

---

## 11. Patterns worth adopting (ranked)

1. **Vary the section shape; one idea per section.** The reference never repeats a layout in adjacent sections. We repeat "heading + list" four times. Aim for at least five distinct shapes on home (split hero, statement, card grid, sticky split, band, inset CTA). *Proof needed: none.*
2. **Sticky aside with the ask on service detail.** A compact card (eyebrow, three focus terms, one reassurance line, button) pinned beside capabilities/outcomes; drops inline after the intro on mobile. Highest-leverage single change for conversions on our deepest pages. *Proof needed: none. The reassurance line must be a commitment we actually keep (e.g. who replies and when), confirmed by the sponsor.*
3. **Service card as an object.** Numeral, arrow affordance, title, one sentence, and a **tag line of three focus terms**; whole card is the link; decisive hover (surface change, not a 2px bar). Add a `focusAreas: string[]` field per service in content. *Proof needed: none.*
4. **Sticky-intro approach section with display-scale numerals.** Left column names the method in three or four verbs and stays put; right column scrolls the steps. A `ProcessSteps` variant, not a new component. *Proof needed: sponsor confirmation of the engagement steps (already an open `confirm`). Until then it stays hidden; do not state a duration we have not agreed.*
5. **A dark band in the middle of the page, right after the hero.** The first surface change carries the most weight. *Proof needed: hard, as the reference uses it (results stats). Honest substitutes: (a) confirmed company facts only — year founded, headquarters, number of service lines, engagement models — each from `company.ts` with no `confirm` note; (b) if fewer than three facts are confirmed, use the band for the positioning statement (`SplitStatement` on ink) instead of numbers. Never fill it with invented metrics; never count-up a number that is not a measured quantity.*
6. **Hero with a real object beside the headline.** The floating card over a visual gives the first viewport depth. *Proof needed: hard, as built (client outcome chart, star rating, client count). Honest substitutes: (a) a schematic "engagement shape" card — phases along the x-axis, labelled as illustrative of how work is sequenced, with no values or deltas; (b) a capability map card listing the six service lines with the horizon marker; (c) an abstract generative line field (our existing horizon language) promoted to a framed panel. Keep the build technique (DOM card + inline SVG, line drawn once on load, `role="img"` with a text alternative, static under reduced motion). The trust line becomes one verifiable sentence, or is omitted.*
7. **Section header with the index link on the right.** Add an optional `action` slot to `SectionHeading` so "All services" sits in the header row at lg and below the grid on mobile. *Proof needed: none.*
8. **CTA body that removes the objection** (how long, who you talk to, what it is not), plus a secondary action on home. Consider the inset-card treatment so the close does not merge with the footer. *Proof needed: none; the promises (duration, seniority) need sponsor sign-off.*
9. **FAQ intro column with lead and button**, and move a short general FAQ ("working with us") onto the services index as the site's objection-handling section. Keep our native `details` implementation. *Proof needed: none; answers about fees, timelines and staffing need sponsor confirmation.*
10. **Contact page: reassurance line under submit, buyer-phrased message label, direct contact details at display scale.** *Proof needed: confirmed email, phone, response-time commitment.*
11. **Bottom-only section padding so hidden sections leave no gap.** Matters to us more than to them, because so many of our sections are conditional on confirmation. Check our `Section` behaves this way when a section between two others is suppressed. *Proof needed: none.*
12. **Case-study card with the result on the image, and the situation / action / impact case template.** The strongest persuasion device on the reference. *Proof needed: hard — a named or permissioned-anonymous client, a measured result, and an image we own. Substitute until then: do not build the route. If the sponsor can confirm past engagements without metrics, a text-only "engagement note" (sector, problem, what was delivered; no number chip, no client name unless permitted) could reuse the card shape minus the chip. Otherwise leave the slot unrendered, as today.*
13. **Insights cards and article template.** *Proof needed: soft — two or three genuinely authored articles. Only worth building once hs-cmo commits to writing them; an empty or filler blog is worse than none.*
14. **Footer brand block with CTA.** Small, cheap, gives the last screen an action. *Proof needed: none.*

Explicitly not adoptable now: client strip (no confirmed clients), testimonial (no consented quote), team portraits (no owned photography; pages.md already rules this out), star-rating trust line (unverifiable by nature).

## 12. Patterns to avoid

1. **Unverifiable proof as decoration**: star icons with no source, "trusted by N teams", indexed outcome charts, cumulative value figures. All violate rule 9.
2. **Numbers and labels marked up as headings** (h1/h2 result values, h3 client names, h4 FAQ under h2). Keep one h1 and a logical outline.
3. **Click-only accordion and `div` menu toggle.** Keep native `details` and a real `button` with `aria-expanded`.
4. **Reveal animations that hide content until JS + intersection, and replay on every re-entry.** Reveal once, never hide content that is already in the DOM for no-JS/reduced-motion users, and honour `prefers-reduced-motion`.
5. **Accent colour as small text** on light surfaces (fails 4.5:1). Use the accent for fills, rules and large numerals; use our `signal-text` token for small labels.
6. **Per-word hero headline animation.** Delays the LCP text; our "no motion on hero text" rule stands.
7. **Continuous marquee with no pause control**; and a ticker of text names posing as logos.
8. **Thin, templated detail pages.** Their service page is three short paragraphs with the same two cases on all six pages; their case study is under 100 words. Borrow the layout devices, not the depth.
9. **Fixed-height cards with space-between.** They break with real copy (our longest service name is 33 characters). Use min-height and let content set the height.
10. **Grid with an empty track** (3 cards in 4 columns).
11. **Success state inside the submit button** with no focus move or announcement, and browser-bubble-only validation. Keep our FormStatus design.
12. **Selects that preselect the first option**, forcing an answer the user did not give.
13. **Translucent blurred sticky header.** Costs paint on scroll and lowers nav contrast over photos; our solid header with a scrolled border is better.
14. **A third font family for incidental UI.** Two families maximum.
15. **Stock photography as the main source of atmosphere** (skyline, boardroom, chess pieces). It reads as template and conflicts with our standalone rule on imagery; any visual we add should be drawn or generated in our own system.
16. **No privacy page, no consent on the form, no structured data, no Open Graph image.** We already do these; do not regress.
