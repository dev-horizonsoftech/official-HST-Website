---
name: about-values-team
description: HS-052 About values/team: reference row opens a modal (not an accordion), native dialog pattern, /system preview hydration warning, CSS modules broken
metadata:
  type: project
---

Reference A's About team rows open a centred modal (800x402 cream frame, portrait + tile card, backdrop black/45 blur 8), not an inline accordion. Built as native `<dialog>` in src/components/about/TeamList.tsx; showModal() is called in an effect AFTER the member renders, otherwise focus lands on the empty dialog instead of the close button.

/system/* preview pages log a hydration attribute mismatch (`data-revealed` set by RevealObserver before the page segment hydrates); /system/proof has it too, real routes do not. Not caused by section code.

CSS modules do not work here (turbopack `*.css` rule serves `*.module.css` as global; `styles.x` undefined). Custom rules go in globals.css blocks.

**How to apply:** reuse TeamList's dialog shape for any future person/quote modal; ignore the /system hydration warning when judging a section; never add a .module.css. See [[kora-reference-measuring]].
