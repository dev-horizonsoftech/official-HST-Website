# Reference B hero: second measurement pass (lead, 2026-11-25)

Taken by the lead with Playwright and system Chrome at 1440x900 from the reference's live preview, after the sponsor asked for the hero animation and the colours to match exactly. Values are computed styles and per-frame samples. Measurement data only: no code, path data, copy or image from the reference is stored here or used.

## 1. Colour styles declared by the reference (its default theme)

| Role | Value |
|---|---|
| Page background | #EFF0F2 |
| Surface (nav pill, CTA field, cards) | #FFFFFF |
| Hairline | #E2E4E8 |
| Ink (text, dark pills) | #0E1015 |
| Dark surfaces | #171A21, #242832 |
| Muted text | #4D535D |
| Subtle text (on dark only; fails on the light page) | #A7ADB7 |
| Accent fill | #2442D8 |
| Accent text | #2B47D9 |
| Accent light (hover, glow) | #4A66F0 |
| Accent on dark | #8DA2FF |
| Tints (illustration, highlights) | #D2D9FF, #A3B0F8, #EEF1FD |
| Ink alphas | 8%, 12%, 18%, 40%, 50%, 85% of #0E1015 |
| Light alphas | 14%, 45%, 70% of #EFF0F2 |

Shadows in use: nav pill `0 8px 30px rgba(14,16,21,.12)`; CTA field `0 8px 20px -12px rgba(14,16,21,.25)`; showcase `0 40px 80px -40px rgba(14,16,21,.45)`; card `0 24px 48px -32px rgba(14,16,21,.22)`; outline `inset 0 0 0 1.5px rgba(14,16,21,.22)`; focus ring `0 0 0 3px #0E1015, 0 0 0 4px rgba(239,240,242,.9)`.

Type: Fraunces (variable) weight 400 for headings, tracking -0.01em; Geist for body and UI; Geist Mono for labels (12px/16.8, tracking 0.04em, uppercase; 10px/13 tracking 0.06em for tag chips).

## 2. Computed styles of the hero's elements (1440x900, after load)

| Element | Rect (x y w h) | Background | Radius | Padding / gap | Text colour | Font | Other |
|---|---|---|---|---|---|---|---|
| body | 0 0 1440 4484.9 | rgb(239, 240, 242) | 0px | 0px / normal | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal |  |
| nav pill | 475.3 16 489.5 46.4 | rgb(255, 255, 255) | 999px | 6px / 4px | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal | shadow rgba(14, 16, 21, 0.12) 0px 8px 30px 0px |
| nav logo link | 481.3 22 78 34.4 | rgba(0, 0, 0, 0) | 0px | 6px 12px / 0px | rgb(0, 0, 238) | sans-serif 12px/normal w400 lsnormal |  |
| nav link | 563.3 22.8 79 32.8 | rgba(0, 0, 0, 0) | 999px | 8px 12px / 0px | rgb(0, 0, 238) | sans-serif 12px/normal w400 lsnormal |  |
| nav CTA | 852.7 22.8 106 32.8 | rgb(14, 16, 21) | 999px | 8px 16px / 0px | rgb(0, 0, 238) | sans-serif 12px/normal w400 lsnormal |  |
| nav CTA label | 868.7 30.8 74 16.8 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(239, 240, 242) | Geist 14px/16.8px w600 lsnormal |  |
| nav link label | 575.3 30.8 55 16.8 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(77, 83, 93) | Geist 14px/16.8px w400 lsnormal |  |
| h1 | 300 152 840 100.8 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(14, 16, 21) | "Fraunces Variable" 48px/50.4px w400 ls-0.48px |  |
| h1 accent span | 518.7 197.4 402.6 59 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(43, 71, 217) | "Fraunces Variable" 48px/50.4px w400 ls-0.48px |  |
| supporting line | 460 276.8 520 55.8 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(77, 83, 93) | Geist 18px/27.9px w400 lsnormal |  |
| CTA button label | 0 0 0 0 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal |  |
| blurred glow 0 | -280 120 720 720 | rgba(0, 0, 0, 0) | 999px | 0px / normal | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal | image radial-gradient(50% 50%, rgb(36, 66, 216) 0%, rgba(36, 66, 216, 0) 72%); filter blur(60px); opacity 0.3; absolute |
| blurred glow 1 | 0 200 1440 460 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal | image radial-gradient(50% 50%, rgb(74, 102, 240) 0%, rgba(74, 102, 240, 0) 70%); filter blur(60px); opacity 0.24; absolute |
| showcase | 242.2 616 955.7 514.6 | rgba(0, 0, 0, 0) | 20px | 40px / 0px | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal | shadow rgba(14, 16, 21, 0.45) 0px 40px 80px -40px; transform matrix(0.9189, 0, 0, 0.9189, 0, 0) |
| showcase card | 811.9 792.4 349.2 301.4 | rgb(255, 255, 255) | 20px | 20px 20px 16px / 0px | rgb(0, 0, 0) | sans-serif 12px/normal w400 lsnormal | shadow rgba(14, 16, 21, 0.22) 0px 24px 48px -32px |
| card text 0 | 830.3 810.8 312.4 15.4 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(77, 83, 93) | "Geist Mono" 12px/16.8px w400 ls0.48px |  |
| card text 1 | 830.3 829.9 312.4 24.3 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(14, 16, 21) | "Fraunces Variable" 22px/26.4px w400 ls-0.22px |  |
| card text 2 | 859.7 877.1 148.3 16.5 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(14, 16, 21) | Geist 14px/18.2px w400 lsnormal | image linear-gradient(rgba(14, 16, 21, 0.4), rgba(14, 16, 21, 0.4)) |
| card text 3 | 859.7 913.8 231.2 16.7 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(14, 16, 21) | Geist 14px/18.2px w600 lsnormal |  |
| card text 4 | 1115.7 916.2 24.3 11.9 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(255, 255, 255) | "Geist Mono" 10px/13px w400 ls0.6px |  |
| card text 9 | 830.3 1063.7 312.4 15.4 | rgba(0, 0, 0, 0) | 0px | 0px / normal | rgb(77, 83, 93) | "Geist Mono" 12px/16.8px w400 ls0.48px |  |

Not captured in this pass (selector missed): the CTA field wrapper, its text, the dark button and its arrow badge. The first study has them: field 500x60, radius 20, white, padding 6/6/6/20; field text Geist 15/23.25 muted; button 195x48, full radius, padding 6/6/6/22, gap 14, label 14px weight 600 white on #0E1015; a circular light badge holding the arrow, which rotates 45 degrees upward on hover. Re-measure these on the live page before finalising.

Card rows: struck-through rows are drawn with a 40% ink line over 14px/18.2 Geist text; active rows are weight 600 with a 10px mono tag chip (white on accent fill).

## 3. Illustration: structure and colours

- One inline SVG, `viewBox 0 0 1200 900`, in a 1440x520 box at top 96, behind the copy (so it renders about 693x520, centred). `role="img"` with a one-sentence label.
- Ribbon group: three white (#FFFFFF) band segments, two #D2D9FF "underside" segments where the band twists, four small white spots on the band.
- Four figure groups: body #A3B0F8, about 35 wide by 76 to 90 tall in viewBox units; two of them have a #D2D9FF cast-shadow shape about 100x50.
- Bounding boxes in viewBox units, for composition only: band segments 0,639 369x260 (entry, lower left); 450,395 321x392 (middle rise); 829,82 235x421 (final rise ending in the arrowhead, upper right). Underside segments 275,674 314x150 and 681,423 218x102. Figures at about 224,580; 524,660; 638,342; 878,399.

## 4. Load animation, sampled every frame

Times are from the moment the headline starts (about 450ms after navigation in this run, which is hydration; nav, glows, showcase frame and image are painted before that with no entrance).

**Headline.** Every character of line 1 moves together; line 2 follows 50ms later. It is not a per-character stagger, although the markup is one span per character. Each line goes opacity 0 to 1, blur 10px to 0, y 28px to 0 on one curve. Sampled progress: 0.22 at 50ms, 0.37 at 80ms, 0.49 at 115ms, 0.59 at 150ms, 0.70 at 200ms, 0.78 at 250ms, 0.86 at 315ms, 0.91 at 380ms, 0.94 at 450ms, 0.96 at 515ms, 0.98 at 580ms, 0.99 at 650ms, settled by about 900ms. That is an exponential ease-out with no overshoot: `cubic-bezier(0.16, 1, 0.3, 1)` over 0.9s to 1.0s reproduces it.

**Ribbon draw.** The whole ribbon group sits under one SVG `<mask>` that contains a single centre-line path: `fill: none`, `stroke: #FFFFFF`, `stroke-width: 240` (viewBox units, so 20% of the viewBox width), `stroke-linecap: round`, `pathLength="1"`. Its `stroke-dasharray` animates from `0 1` to `1 1`. Start +250ms, end about +2850ms: 2.6s. Sampled dash value against time since its own start: 0.011 at 10%, 0.047 at 20%, 0.13 at 31%, 0.35 at 44%, 0.62 at 54%, 0.86 at 66%, 0.945 at 77%, 0.99 at 90%. That is `easeInOutCubic`, `cubic-bezier(0.65, 0, 0.35, 1)`. When it finishes, the mask is removed and the unmasked artwork remains.

**Figures.** Four groups, opacity 0 to 1 only (no movement), about 0.45s to 0.5s each, in path order, starting at +1.05s, +1.40s, +1.60s and +1.77s. Each appears as the draw front passes its position on the band.

**Other elements** (first study): card on the showcase from +250ms, supporting line from +350ms, CTA field from +450ms, strip from +600ms, each opacity 0 to 1 with y 16px to 0 (card 20px) over about 1.0s on the headline's curve. Card rows change state one at a time between +0.2s and +2.1s.

## 5. Scroll

Showcase `transform: scale(0.919)` at scroll 0 (955.7x514.6 rendered from 1040x560), reaching 1.0 at about 390px of scroll, linear. Nothing else is scroll-linked in the hero.
