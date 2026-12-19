---
name: css-modules-broken-turbopack-rule
description: next.config.ts turbopack rule "*.css" -> as "*.css" turns every *.module.css into global CSS; styles.x is undefined (ProofMotion too)
metadata:
  type: project
---

Found HS-052 (2026-11-25): `turbopack.rules["*.css"] = { loaders: ["@tailwindcss/turbopack"], as: "*.css" }` in next.config.ts also matches `*.module.css` and re-labels it plain CSS (served chunk shows `X.module.css.css`, `:global(` left literally, class names unhashed). Importing `styles` gives `{}`, so `className={styles.tilt}` renders nothing. ProofMotion.module.css on Home (tilt, accordion columns, fade, zoom) is silently dead.

**Why:** lint, tsc and unit tests all pass; only a browser shows the missing classes.
**How to apply:** until the rule is fixed (next.config.ts owner), put motion CSS in a marked globals.css block keyed on data attributes (About uses 4f). After any CSS change, curl the served chunk and grep the selector. See [[footer-flood-and-stale-css]].
