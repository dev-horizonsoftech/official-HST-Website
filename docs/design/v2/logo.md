# Logo: "First light" (decision D2, provisional)

Owner: hs-cdo. Date: 2026-12-14. Status: leading choice, stated tentatively by the sponsor on 2026-12-14 ("I think I like the first light logo"). Built into the site so it can be judged live. Nothing is committed without the sponsor's word.

Source artwork (round 4, final geometry, viewBox `0 0 96 96`): `.gstack/browse-reports/2026-12-14-hst-logo-r4/FirstLight-{light,dark,mono}.svg`, board render `FirstLight.png`. This document restates the geometry so it does not depend on those files.

Intent: a horizon at the moment light arrives. It is calm and exact, it reads as a single shape at 16 px, and it is ours. Nothing glows outside the mark.

---

## 1. The mark

### Geometry

The mark is a circle of radius 40 centred at (48, 48), split by a curved horizon into a **sky** (upper) and a **ground** (lower). The 96 box has 8 units of built-in padding on every side.

**Standard geometry** (colour variants):

```
sky:    M10.56 62.09A40 40 0 1 1 85.44 62.09A64 64 0 0 0 10.56 62.09Z
ground: M12.62 66.67A64 64 0 0 1 83.38 66.67A40 40 0 0 1 12.62 66.67Z
```

**Wide-gap geometry** (one colour, and every render under 24 px):

```
sky:    M9.75 59.69A40 40 0 1 1 86.25 59.69A64 64 0 0 0 9.75 59.69Z
ground: M13.87 68.86A64 64 0 0 1 82.13 68.86A40 40 0 0 1 13.87 68.86Z
```

The wide gap is about 12 units at the centre (2 px at 16 px) against about 6 in the standard geometry. Without it the horizon closes up in one colour and at favicon size.

### Sky gradient (both colour variants)

```xml
<radialGradient id="{unique}" gradientUnits="userSpaceOnUse" cx="48" cy="114" r="106">
  <stop offset="0.604" stop-color="var(--color-logo-glow)"/>  <!-- #F1FFB8 -->
  <stop offset="0.632" stop-color="var(--color-logo-lime)"/>  <!-- #D7F56B -->
  <stop offset="0.715" stop-color="var(--color-green)"/>      <!-- #5DC39B -->
  <stop offset="0.861" stop-color="var(--color-logo-mid)"/>   <!-- #2F9E7B -->
  <stop offset="1.000" stop-color="var(--color-logo-deep)"/>  <!-- #0E5C4D -->
</radialGradient>
```

The gradient centre (48, 114) and stop 0.604 (radius 64) are the centre and radius of the horizon arc, so the glow sits exactly on the horizon edge and darkens toward the top. Do not move the centre or the offsets. Sky fill: `fill="url(#{unique}) var(--color-green)"`. The flat colour is the fallback.

### Variants

| Variant (prop) | Use on | Sky | Ground | Geometry | Name colour |
|---|---|---|---|---|---|
| `default` | page `#FCFCFA`, white, cream, tile | gradient | `--color-ink` #242424 | standard | `--color-ink` |
| `on-ink` | ink panels, ink-deep, photo under the overlay | gradient | `--color-logo-deep` #0E5C4D | standard | `--color-tile` |
| `on-green` | the green panel `--color-green` | `--color-ink` | `--color-ink` | wide-gap | `--color-ink` |
| `mono` | one-colour contexts: print, single-ink, embossing, any context where only one colour is allowed | `currentColor` | `currentColor` | wide-gap | `currentColor` |

**On green:** the gradient is never placed on the green panel. Its 0.715 stop equals the panel colour, so the sky dissolves. Use the ink mono version. DoorsScene's current `[&_circle]:fill-tile` override goes away. It uses `variant="on-green"`.

**Never:** recolour the gradient, rotate or flip the mark, add a stroke, shadow, glow or outer ring, place the gradient mark on a mid-tone photo without the overlay, animate the gradient, or put the mark inside a badge or container shape. The only container allowed is the app icon tile (section 5).

---

## 2. Colour tokens

New, added on 2026-12-14 as an additive block in `@theme` in both `docs/design/v2/tokens.css` and `src/app/globals.css` (after Status):

| Token | Value | Role |
|---|---|---|
| `--color-logo-glow` | `#f1ffb8` | sky stop 0.604 |
| `--color-logo-lime` | `#d7f56b` | sky stop 0.632 |
| `--color-logo-mid` | `#2f9e7b` | sky stop 0.861; favicon ground on dark chrome |
| `--color-logo-deep` | `#0e5c4d` | sky stop 1.000; ground of `on-ink` |

Existing, reused: `--color-green` #5dc39b (stop 0.715, sky fallback), `--color-ink` #242424 (light ground), `--color-tile` #fffffa (name on ink).

Rule 5: these are the only source of these colours in components. Use `var(--color-logo-*)` in the SVG. Do not type hex values in TSX. Static asset files (`icon.svg`, the Apple icon source) cannot read CSS variables, so they carry the hex values above literally. That is the one exception, and the values must match this table.

The `--color-logo-*` tokens are **mark-only**. They never appear on buttons, text, borders, backgrounds or charts. They generate Tailwind utilities, and those utilities are not to be used.

---

## 3. Wordmark type: ruling

**The name stays in Manrope. Geist is not adopted.**

- Manrope **600**, tracking **-0.035em**, size `--text-h4` (1.25rem / 20 px), line-height 1.
- Reason: the system is one family (kora-replica.md section 2). A second face only for the name adds a font request and a second voice to every page, and visitors recognise the site by consistency, not by a logotype. The mark is the identity and the name is set in the site's own type. Weight drops from today's 700 to 600 because the gradient mark is visually heavy. 700 next to it reads as shouting, and 600 matches the 585 heading voice with a little extra presence. Tracking moves from -0.04em to -0.035em, the boards' optical spacing at this size.
- The name is never set in all caps and never in a different weight per page.

---

## 4. Sizes and spacing

The values are for the mark's 96-unit box, which includes its own padding.

| Context | Mark box | Gap to name | Name |
|---|---|---|---|
| Header (all breakpoints) | 28 px | 10 px (`gap-2.5`) | 20 px, 600, -0.035em |
| Footer lockup | 28 px | 10 px | 20 px |
| Home section lockups (ProofTestimonials, HomeProcess, HomeSeekers, DoorsScene, HomeClose) | 28 px | 10 px | 20 px |

- The name's optical centre aligns with the circle's centre (`items-center` does this, because the box is square and the circle is centred).
- **Minimum:** the colour mark is never rendered with a box smaller than 24 px. From 16 to 23 px use the wide-gap geometry, which is what the favicon uses. Never below 16 px.
- **Clear space:** at least 0.25 x the box on all sides of the lockup (7 px at 28 px), in addition to the built-in padding. Nothing else (nav pill edge, text, rule) enters it.
- The footer's giant text wordmark (`data-footer-wordmark`) is typographic and is not part of this change.

---

## 5. Favicon and app icon

- **`src/app/icon.svg`** (new): the mark alone on transparent, wide-gap geometry, sky gradient in hex (same stops, same `cx 48 cy 114 r 106`), ground `#242424`. A `<style>` block with `@media (prefers-color-scheme: dark) { .ground { fill: #2f9e7b } }` keeps the ground visible on dark browser chrome. No other simplification: the two shapes hold at 16 px with the wide gap.
- **`src/app/apple-icon.png`** (new), 180 x 180, opaque, because iOS fills transparency with black. Background `#fcfcfa`. Standard-geometry `default` variant centred, box 132 px (circle about 110 px). No rounded corners in the file, because iOS applies the mask.
- **`src/app/favicon.ico`**: replace it with a 16 + 32 px ICO rendered from `icon.svg` (light ground), so legacy clients match. Do not leave the old icon in place.
- The Open Graph image (`opengraph-image.tsx`) is out of scope here. If it shows a mark, it gets a separate ruling.

---

## 6. Accessibility

- The SVG is decorative: `aria-hidden="true" focusable="false"`. The link that wraps the lockup carries `aria-label="{company.name}, home"` in the header. The footer link uses the same label. Where the lockup is not a link, the visible name is the accessible text. No `<title>` in the inline SVG, so the name is not announced twice.
- Logos are exempt from WCAG 1.4.11, but the system still requires the name text to pass 4.5:1. Ink on page is 15.6:1, ink on green 7.3:1, tile on ink 15:1.
- **Lime and glow never carry meaning on their own,** and never appear outside the mark. They fail as text on light surfaces (lime on page is about 1.2:1). No state, link, highlight or status may use them.
- The `on-ink` ground (#0E5C4D on #242424) is low contrast by design. The silhouette reads through the sky. Do not "fix" it with a stroke.
- Motion: the mark does not animate. Existing lockup reveals (opacity only) continue to work and still honour reduced motion.

---

## 7. What stays provisional

- **D2 itself.** The sponsor's choice is tentative. The site carries First light so it can be judged live. Swapping marks must stay a one-component change, so do not hard-code the geometry anywhere but `Wordmark.tsx` and the icon files.
- **The tones.** The five stop values and the `on-ink` ground are round-4 board values. hs-cdo runs a token pass after the sponsor sees the mark on the running site (header on page, the green panel, the ink panel, a dark-mode tab). Values may move, but names will not.
- **No trademark or similarity search has been done.** Before launch (Gate 3) the mark needs a clearance search. Until that is done, it is not registered, printed or used off-site.
- The favicon's dark-chrome ground (`#2f9e7b`) is a first ruling, to be confirmed on a real tab.

---

## 8. Verdict

**Approved for implementation**, behind the provisional status above. Conditions: the four variants exactly as in section 1, unique gradient ids per instance, no hex in TSX, and the Manrope 600 lockup at the sizes in section 4. hs-cdo reviews the running build before the sponsor sees it.

### Engineer notes (binding)

- **Gradient ids must be unique per rendered instance** (the header and mobile menu render the mark at the same time). A gradient whose `<defs>` sit inside a `display:none` subtree fails to paint in Chromium and Firefox. Generate an id per instance and never share one `<defs>`.
- Do not use `--color-logo-*` outside the mark.
- Do not add Geist or any font.
- Do not change other tokens. Only hs-cdo does.
