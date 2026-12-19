import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** y of each sea line below the horizon (y = 160 + sum of 5 * 1.3^n). */
const LINES = [165.0, 171.5, 179.9, 190.9, 205.2, 223.8, 247.9, 279.3, 320.1, 373.1, 442.0] as const;
const HORIZON_Y = 160;
const VIEW_WIDTH = 1200;

const heights = {
  hero: "h-50 md:h-70 lg:h-90",
  compact: "h-30 md:h-40 lg:h-50",
  /** Absolute fill of the bottom 45% of the HeroFramed panel. */
  frame: "absolute inset-x-0 bottom-0 h-[45%]",
} as const;

type HorizonFieldProps = {
  variant: keyof typeof heights;
  /** Marker position in percent of the width, or null for no marker (404). */
  marker: number | null;
  /**
   * "ink" multiplies line opacity by 0.8 (footer). "ink-hero" draws paper lines at
   * 0.8 opacity with the horizon line at 0.6, inside the HeroFramed panel.
   */
  surface?: "light" | "ink" | "ink-hero";
  className?: string;
};

/**
 * The signature graphic (design-system section 9). Server-rendered inline SVG,
 * CSS-only draw animation that collapses to the end state under reduced motion.
 * Full-bleed: place it outside Container.
 */
export function HorizonField({ variant, marker, surface = "light", className }: HorizonFieldProps) {
  const originX = marker === null ? VIEW_WIDTH / 2 : (marker / 100) * VIEW_WIDTH;
  const lineStyle = (index: number): CSSProperties => ({
    transformBox: "view-box",
    transformOrigin: `${originX}px 0`,
    animationDelay: `${80 + index * 45}ms`,
  });

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none w-full overflow-hidden", variant !== "frame" && "relative", heights[variant], className)}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} 480`}
        preserveAspectRatio="none"
        focusable="false"
        className={cn("absolute inset-0 size-full text-foreground", surface !== "light" && "opacity-80")}
      >
        <line
          x1="0"
          x2={VIEW_WIDTH}
          y1={HORIZON_Y}
          y2={HORIZON_Y}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity={surface === "ink-hero" ? "0.75" : "0.85"}
          vectorEffect="non-scaling-stroke"
          className="animate-hf-draw"
          style={lineStyle(0)}
        />
        {LINES.map((y, index) => (
          <line
            key={y}
            x1="0"
            x2={VIEW_WIDTH}
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity={(0.12 + index * 0.016).toFixed(3)}
            vectorEffect="non-scaling-stroke"
            className="animate-hf-draw"
            style={lineStyle(index + 1)}
          />
        ))}
      </svg>

      {marker === null ? null : (
        <>
          <span
            className="absolute top-[33.333%] bottom-0 w-px origin-top animate-hf-plumb bg-signal opacity-50"
            style={{ left: `${marker}%`, animationDelay: "700ms" }}
          />
          <span
            className="absolute top-[33.333%] size-3 animate-hf-marker rounded-full bg-signal shadow-[0_0_0_4px_var(--background)]"
            style={{ left: `${marker}%`, transform: "translate(-50%, -50%)", animationDelay: "500ms" }}
          />
        </>
      )}
    </div>
  );
}

type HorizonRuleProps = {
  /** Optional 7px signal dot position, in percent. */
  marker?: number;
  className?: string;
};

/** Static section divider: a 1px rule across the container, with an optional dot. */
export function HorizonRule({ marker, className }: HorizonRuleProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mx-auto w-full max-w-[calc(var(--container-page)+2*var(--spacing-gutter))] px-gutter",
        className,
      )}
    >
      <div className="relative h-px bg-border">
        {marker === undefined ? null : (
          <span
            className="absolute top-1/2 size-[7px] rounded-full bg-signal shadow-[0_0_0_3px_var(--background)]"
            style={{ left: `${marker}%`, transform: "translate(-50%, -50%)" }}
          />
        )}
      </div>
    </div>
  );
}
