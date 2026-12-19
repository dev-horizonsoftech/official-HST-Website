import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { HeadIn } from "./NightMotion";

/*
 * Shared server pieces of the Home body blocks A to F (HS-060; docs/design/v3/direction.md
 * section 9.0; body-spec.md "Shared"): the tone of a block, its hairlines, the section label
 * and the section head with its entrance.
 */

export type Tone = "night" | "day";

/** Surface, text and focus ring per tone. Every block is `relative isolate` so grain sits behind content. */
export const toneClass: Record<Tone, string> = {
  night:
    "relative isolate bg-night text-on-night [--ring-halo:var(--color-night)] [--ring:var(--color-on-night)]",
  day: "relative isolate bg-day text-on-day [--ring-halo:var(--color-day)] [--ring:var(--color-on-day)]",
};

/** The 25/50/75% hairlines (one at 50% from 768, none on phone), full height, above the block. */
export function Hairlines({ tone }: { tone: Tone }) {
  const line = cn(
    "absolute inset-y-0 w-px",
    tone === "night" ? "bg-night-hairline" : "bg-day-hairline",
  );
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 hidden md:block"
    >
      <span className={cn(line, "left-1/4 hidden lg:block")} />
      <span className={cn(line, "left-1/2")} />
      <span className={cn(line, "left-3/4 hidden lg:block")} />
    </div>
  );
}

/** The reference's hatch mark: the artwork at its natural size (94 x 17), centred in a 25 x 11 clip box. Decorative. */
export function Hatch({ className }: { className?: string }) {
  return (
  <span
    aria-hidden="true"
    className={cn("block h-[11px] w-[25px] shrink-0 overflow-hidden", className)}
  >
    <svg
      focusable="false"
      viewBox="0 0 93.865 16.562"
      className="-mt-[3px] -ml-[34.5px] block h-[16.562px] w-[93.865px] max-w-none fill-current"
    >
      <path d="M56.561 14.72 40.21 0l-1.657 1.84 16.35 14.721ZM64.021 14.72 47.672 0l-1.658 1.84 16.35 14.721ZM71.482 14.72 55.133 0l-1.658 1.84 16.35 14.721ZM78.943 14.72 62.594 0l-1.658 1.84 16.35 14.721ZM86.404 14.72 70.055 0l-1.658 1.84 16.35 14.721ZM93.865 14.72 77.516 0l-1.658 1.84 16.35 14.721ZM48.85 14.72 32.5 0l-1.658 1.84 16.35 14.721ZM41.138 14.72 24.79 0l-1.659 1.84 16.35 14.721ZM33.428 14.72 17.078 0l-1.657 1.84 16.35 14.721ZM25.717 14.72 9.367 0 7.711 1.84l16.347 14.722ZM18.006 14.72 1.656 0 0 1.84l16.348 14.722Z" />
    </svg>
  </span>
  );
}

/** The reference's hatch (eleven slanted strokes, 25 x 11, 35 left of the text), then the mono label (13/16.9, tracking 0.26px), 16px apart. */
export function SectionLabel({
  children,
  tone,
}: {
  children: ReactNode;
  tone: Tone;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] uppercase",
        tone === "night" ? "text-on-night" : "text-on-day",
      )}
    >
      <Hatch />
      {children}
    </p>
  );
}

/** h2 60/60, tracking -1.8px (40/42, -1.2px on phone), weight 400. */
export const h2Class =
  "font-sans text-[2.5rem]/[2.625rem] font-normal tracking-[-1.2px] lg:text-[3.75rem]/[3.75rem] lg:tracking-[-1.8px]";

type BlockHeadProps = {
  id: string;
  tone: Tone;
  label: string;
  title: string;
  blurb?: ReactNode;
  /** h2 width: 430 measured; the close band's is 490. */
  titleClassName?: string;
  blurbClassName?: string;
  className?: string;
  /** Scroll-in profile: "slow" for every block but the rows (D), which use "quick". */
  spring?: "slow" | "quick";
};

/**
 * Label, h2 20 below it, blurb 20 below the h2. Only these three animate on enter: opacity
 * 0.001 to 1, delays 0 / 0.1 / 0.2. Position (x = 390, 760 or 40) is the caller's.
 */
export function BlockHead({
  id,
  tone,
  label,
  title,
  blurb,
  titleClassName,
  blurbClassName,
  className,
  spring = "slow",
}: BlockHeadProps) {
  return (
    <div className={className}>
      <HeadIn spring={spring}>
        <SectionLabel tone={tone}>{label}</SectionLabel>
      </HeadIn>
      <HeadIn delay={0.1} spring={spring}>
        <h2
          id={id}
          className={cn("mt-5 max-w-[430px]", h2Class, titleClassName)}
        >
          {title}
        </h2>
      </HeadIn>
      {blurb ? (
        <HeadIn delay={0.2} spring={spring}>
          <p
            className={cn(
              "mt-5 max-w-[700px] text-base/[1.7] font-light tracking-[0.32px]",
              tone === "night" ? "text-on-night/85" : "text-on-day/90",
              blurbClassName,
            )}
          >
            {blurb}
          </p>
        </HeadIn>
      ) : null}
    </div>
  );
}

/** Text link with the underline drawn from the left over 450ms, on hover and keyboard focus. */
export const drawLinkClass = "group/draw inline-block";
export const drawLineClass =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-[450ms] ease-snap group-hover/draw:bg-[length:100%_1px] group-focus-visible/draw:bg-[length:100%_1px]";
