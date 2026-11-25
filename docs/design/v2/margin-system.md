# Site colour, type and shape: reference B's system (supersedes `skin-delta.md` sections 1 and 2)

Lead (PM), 2026-11-25. Sponsor, verbatim: "I want it to look exactly like the colours from Margin advisory template but the Animation must be from Kora". Colours, type and surface treatment across the whole site follow reference B. Motion and page flow below the hero follow reference A as already specified in `motion.md`. hs-cdo reviews the result and may rename tokens; values come from the sponsor's instruction and are measured in `docs/design/research/margin-hero-measured.md`.

## Palette (exact)

| Token (new canonical name) | Value | Use |
|---|---|---|
| `page` | #EFF0F2 | Page background |
| `surface` | #FFFFFF | Cards, nav pill, fields, panels on the page |
| `hairline` | #E2E4E8 | Dividers between rows |
| `ink` | #0E1015 | Text, primary buttons, dark panels, footer |
| `ink-2` / `ink-3` | #171A21 / #242832 | Raised surfaces on dark panels |
| `muted` | #4D535D | Secondary text, nav links, labels (6.8:1 on page) |
| `subtle` | #A7ADB7 | Text on dark surfaces only (fails on the light page) |
| `accent` | #2442D8 | Accent fills: tag chips, markers, active states. Label on it is #FFFFFF (7.4:1) |
| `accent-text` | #2B47D9 | Accent text on page or surface (6.1:1 on page) |
| `accent-light` | #4A66F0 | Hover on accent fills, glows |
| `accent-on-dark` | #8DA2FF | Accent text on ink |
| `tint` / `tint-strong` / `tint-soft` | #D2D9FF / #A3B0F8 / #EEF1FD | Illustration, highlight mark, soft panels |
| `control-border` | rgba(14,16,21,.5) | Input and control borders (3:1 on page and surface) |

Shadows: `pill` 0 8px 30px rgba(14,16,21,.12); `field` 0 8px 20px -12px rgba(14,16,21,.25); `card` 0 24px 48px -32px rgba(14,16,21,.22); `showcase` 0 40px 80px -40px rgba(14,16,21,.45); `outline` inset 0 0 0 1.5px rgba(14,16,21,.22). Focus ring: 0 0 0 3px #0E1015, 0 0 0 4px rgba(239,240,242,.9) (on dark surfaces invert it: 3px #EFF0F2, 4px rgba(14,16,21,.9)).

Radii: pills 999px; cards, fields and panels 20px.

## Type

- Headings: **Fraunces** (variable, `next/font/google`), weight 400, tracking -0.01em. Hero h1 48/50.4 at 1440 and 34/35.7 at 390; section headings 32px at 1440; card titles 22/26.4. No heavy weights, no uppercase headings.
- Body and UI: **Geist**, 14/16.8 (nav, buttons, weight 600 for button labels), 15/23.25 (field text), 18/27.9 (leads), body 16 to 17 with 1.55 line height.
- Labels: **Geist Mono**, 12px/16.8, tracking 0.04em, uppercase, in `muted`; 10px/13 tracking 0.06em for tag chips.
- Instrument Sans and Newsreader are removed from `fonts.ts`.

## Mapping from the token names already in the code

Keep every existing name working as an alias so nothing breaks, and add the canonical names above.

| Existing name | Now points at | Note |
|---|---|---|
| `paper` | `page` #EFF0F2 | The page is grey, not white |
| `stone` / mist | `surface` #FFFFFF | Cards are white on the grey page (the inverse of `skin-delta.md`) |
| `ink` | #0E1015 | |
| `ink-soft`, `ink-muted` | `muted` #4D535D | One muted level, as the reference has |
| `line` | `hairline` #E2E4E8 | |
| `line-strong` | `control-border` | |
| `ember` | `accent` #2442D8 | **Label on it must be white.** Any ink text on this fill fails contrast: fix each use |
| `ember-hover` | `accent-light` #4A66F0 | |
| `ember-mark` | `tint` #D2D9FF | The one highlighted phrase per page |
| sky / colour-field surface tokens | retired for page sections | Use `ink` panels and `surface` cards instead |

## Component rules that follow

- Primary button everywhere: `ink` pill, label `page` colour or white, Geist 14 weight 600. The accent-filled button variant is retired; alias it to the ink pill. Secondary: text link in `ink` with the arrow, or a `surface` pill with the outline shadow.
- Cards: `surface` with radius 20 and the `card` shadow, no border. Rows inside cards and lists are divided by `hairline`.
- Labels and eyebrows: Geist Mono uppercase as above (this reverses `skin-delta.md`'s sentence-case eyebrows).
- Dark panels and the footer: `ink` with `page`-coloured text, `subtle` for secondary text, `accent-on-dark` for accent text.
- Accent is used sparingly, as the reference does: one accent phrase in a headline, the wordmark's full stop, active markers and tag chips. Never as a large fill.
- Forms: fields are `surface` with `control-border`, radius 20 for large fields and 12 for compact ones, focus ring as above. Error colour stays as specified in v2 (must pass 4.5:1 on `surface`).

## What does not change

Every motion pattern, trigger, timing and budget in `motion.md`; component anatomy and props in `components.md`; the engineer ownership in `build-plan.md`.
