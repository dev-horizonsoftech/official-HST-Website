/**
 * Motion tokens for motion/react (mobile menu, StickyAsk bar, filter sheet),
 * mirrored from the CSS variables in globals.css (--dur-*, --ease-*, --stagger-*).
 * Seconds, because Motion takes seconds. Reveals are CSS (see RevealObserver).
 */
export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  panel: 0.28,
  reveal: 0.7,
  card: 0.64,
  draw: 1.2,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1],
  snap: [0.25, 1, 0.5, 1],
  in: [0.5, 0, 0.75, 0],
  inOut: [0.65, 0, 0.35, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/**
 * The reference hero's springs, measured (hero-motion-spec.md sections 3 and 5),
 * as Motion transitions. `a`: overdamped, 93% at 0.4s, no overshoot. `door`: the
 * doors' entrance. `hover`: the button's icon block, about 2px of overshoot.
 */
export const heroSpring = {
  a: { type: "spring", stiffness: 400, damping: 65, mass: 1 },
  door: { type: "spring", bounce: 0.2, duration: 0.6 },
  hover: { type: "spring", bounce: 0.2, duration: 0.4 },
} as const;

export const stagger = {
  word: 0.03,
  item: 0.08,
  menu: 0.04,
} as const;

/**
 * The reference's slow scroll-in fade (HS-073; anim-audit/motion-audit.md section 2):
 * 50% at 100 ms, 90% at 333 ms, 99% at 667 ms. Opacity only. The quick profile is `heroSpring.hover`.
 */
export const fadeSpring = { type: "spring", stiffness: 400, damping: 60, mass: 1 } as const;

/**
 * The night menu's drop (motion-audit.md section 6, HS-073): each half travels from
 * translateY(-100%) to 0 on open and back out the top on close, ease in-out, no fade.
 * Left half 0.45s; right half 0.58s, starting 0.08s later. Seconds.
 */
export const menuDrop = {
  ease: [0.44, 0, 0.56, 1],
  left: { duration: 0.45, delay: 0 },
  right: { duration: 0.58, delay: 0.08 },
} as const;

/** CSS `translate` transition for one half of the menu drop. */
export function menuDropTransition(half: "left" | "right"): string {
  const { duration: seconds, delay } = menuDrop[half];
  return `translate ${seconds}s cubic-bezier(${menuDrop.ease.join(", ")}) ${delay}s`;
}
