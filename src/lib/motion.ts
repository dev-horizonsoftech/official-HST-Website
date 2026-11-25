/**
 * Motion tokens for motion/react, mirrored from the CSS variables in
 * globals.css (--dur-*, --ease-*). Seconds, because Motion takes seconds.
 */
export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.64,
  draw: 0.9,
} as const;

export const ease = {
  out: [0.25, 1, 0.5, 1],
  in: [0.5, 0, 0.75, 0],
  inOut: [0.65, 0, 0.35, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** Scroll reveal: opacity 0 to 1, y 12px to 0. */
export const reveal = {
  y: 12,
  duration: duration.slow,
  /** Delay between staggered children, capped at 6 children. */
  stagger: 0.06,
  maxStaggered: 6,
  viewportAmount: 0.2,
} as const;

/** Mobile menu links: y 8px to 0, 40ms stagger, 280ms each. */
export const menu = {
  y: 8,
  stagger: 0.04,
  itemDuration: 0.28,
} as const;

/** Delay for the n-th (0-based) staggered child, capped. */
export function staggerDelay(index: number, base = 0): number {
  return base + Math.min(index, reveal.maxStaggered - 1) * reveal.stagger;
}
