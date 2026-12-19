import { useId } from "react";
import { cn } from "@/lib/utils";

type WordmarkVariant = "default" | "on-ink" | "on-green" | "mono";

type WordmarkProps = {
  name: string;
  /**
   * docs/design/v2/logo.md section 1. "default": gradient sky, ink ground, ink name (light surfaces).
   * "on-ink": gradient sky, deep ground, tile name (ink panels). "on-green": ink mono, for the green
   * panel (the gradient never sits on green). "mono": one colour, currentColor.
   */
  variant?: WordmarkVariant;
  className?: string;
};

/*
 * Mark geometry, viewBox 0 0 96 96 (logo.md section 1). Kept only here and in the icon files so a
 * mark swap stays a one-component change.
 */
const GEOMETRY = {
  standard: {
    sky: "M10.56 62.09A40 40 0 1 1 85.44 62.09A64 64 0 0 0 10.56 62.09Z",
    ground: "M12.62 66.67A64 64 0 0 1 83.38 66.67A40 40 0 0 1 12.62 66.67Z",
  },
  wide: {
    sky: "M9.75 59.69A40 40 0 1 1 86.25 59.69A64 64 0 0 0 9.75 59.69Z",
    ground: "M13.87 68.86A64 64 0 0 1 82.13 68.86A40 40 0 0 1 13.87 68.86Z",
  },
} as const;

/*
 * Colours are written as literal arbitrary-property classes on purpose: Tailwind v4 emits a theme
 * variable only when a scanned class or CSS references it, and nothing else uses the logo tokens.
 * A var() in an inline style alone leaves --color-logo-* undefined (the stops paint black).
 */

/** Sky gradient stops: offset and token. Do not move them (logo.md section 1). */
const SKY_STOPS = [
  ["0.604", "[stop-color:var(--color-logo-glow)]"],
  ["0.632", "[stop-color:var(--color-logo-lime)]"],
  ["0.715", "[stop-color:var(--color-green)]"],
  ["0.861", "[stop-color:var(--color-logo-mid)]"],
  ["1", "[stop-color:var(--color-logo-deep)]"],
] as const;

const GROUND: Record<WordmarkVariant, string> = {
  default: "fill-ink",
  "on-ink": "[fill:var(--color-logo-deep)]",
  "on-green": "fill-ink",
  mono: "fill-current",
};

const NAME_COLOUR: Record<WordmarkVariant, string | undefined> = {
  default: "text-ink",
  "on-ink": "text-tile",
  "on-green": "text-ink",
  mono: undefined,
};

/**
 * Wordmark: the First light mark and the company name in Manrope 600 (logo.md sections 3 and 4).
 * Purely visual: wrap it in a link with an aria-label, or let the visible name be the text.
 *
 * Decision D2, provisional. Sponsor, 2026-12-14, verbatim: "I think I like the first light logo".
 * The choice is tentative; the mark is in the site so it can be judged live. It replaces the
 * provisional ring mark.
 */
export function Wordmark({ name, variant = "default", className }: WordmarkProps) {
  // One gradient id per rendered instance: header and mobile menu render the mark at once, and a
  // gradient whose defs sit in a display:none subtree does not paint. Strip useId's punctuation so
  // the id is safe inside url(#...).
  const gradientId = `logo-sky-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const colour = variant === "default" || variant === "on-ink";
  const shape = colour ? GEOMETRY.standard : GEOMETRY.wide;
  const flatSky = variant === "mono" ? "fill-current" : "fill-ink";

  return (
    <span className={cn("inline-flex items-center gap-2.5", NAME_COLOUR[variant], className)}>
      <svg width="28" height="28" viewBox="0 0 96 96" aria-hidden="true" focusable="false" className="size-7 shrink-0">
        {colour ? (
          <defs>
            <radialGradient id={gradientId} gradientUnits="userSpaceOnUse" cx="48" cy="114" r="106">
              {SKY_STOPS.map(([offset, stop]) => (
                <stop key={offset} offset={offset} className={stop} />
              ))}
            </radialGradient>
          </defs>
        ) : null}
        {colour ? (
          <path d={shape.sky} style={{ fill: `url(#${gradientId}) var(--color-green)` }} />
        ) : (
          <path d={shape.sky} className={flatSky} />
        )}
        <path d={shape.ground} className={GROUND[variant]} />
      </svg>
      <span className="text-h4 leading-none font-semibold tracking-[-0.035em]">{name}</span>
    </span>
  );
}

/**
 * The First light mark alone in the mono variant (one colour, currentColor), for large
 * decorative uses on night: the footer mark and the menu crop (direction.md 9.0 G and H).
 * The colour mark is never used at these sizes (it becomes the banned green orb).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false" className={cn("shrink-0", className)}>
      <path d={GEOMETRY.wide.sky} className="fill-current" />
      <path d={GEOMETRY.wide.ground} className="fill-current" />
    </svg>
  );
}
