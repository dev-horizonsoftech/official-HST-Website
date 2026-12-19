import { cn } from "@/lib/utils";
import { HorizonField } from "./Horizon";

/**
 * Token scope for a light object (white card) placed on an ink surface, such as
 * the hero PipelineCard: re-points the semantic variables at the light values so
 * `meta`, `eyebrow`, borders and the focus ring read correctly on white.
 */
export const lightScope =
  "[--background:var(--color-surface)] [--foreground:var(--color-ink)] [--card:var(--color-surface)] [--muted-foreground:var(--color-ink-muted)] [--text-soft:var(--color-ink-soft)] [--border:var(--color-line)] [--input:var(--color-line-strong)] [--ring:var(--color-ember-strong)] [--signal:var(--color-ember)] [--signal-text:var(--color-ember-strong)]";

export type PipelineSchematic = {
  variant: "pipeline";
  /** 4 or 5 stage labels, each at most 14 characters. */
  stages: readonly string[];
  /** 0-based index of the current stage. */
  current: number;
  /** Accessible description, e.g. "Illustration: a requisition moves through ...". */
  label: string;
};

export type CoverageSchematic = {
  variant: "coverage";
  /** Up to 6 labelled points on a 6 x 4 grid (x 0-5, y 0-3). Labels only, never counts. */
  points: readonly { label: string; x: number; y: number }[];
  label: string;
};

export type PathSchematic = { variant: "path" };

export type HorizonSchematic = {
  variant: "horizon";
  marker: number | null;
  surface?: "light" | "ink" | "ink-hero";
  size?: "hero" | "compact";
};

export type SchematicProps = (PipelineSchematic | CoverageSchematic | PathSchematic | HorizonSchematic) & {
  className?: string;
};

/**
 * Drawn stand-ins for photographs and charts (components.md G10), in the line
 * language. They never imply data. Meaningful variants (pipeline, coverage) are
 * `role="img"` with a label; decorative ones (path, horizon) are aria-hidden.
 */
export function Schematic(props: SchematicProps) {
  switch (props.variant) {
    case "pipeline":
      return <Pipeline {...props} />;
    case "coverage":
      return <Coverage {...props} />;
    case "path":
      return <DrawnPath className={props.className} />;
    case "horizon":
      return (
        <HorizonField
          variant={props.size ?? "compact"}
          marker={props.marker}
          surface={props.surface}
          className={props.className}
        />
      );
  }
}

function Pipeline({ stages, current, label, className }: PipelineSchematic & { className?: string }) {
  const last = stages.length - 1;
  return (
    <div role="img" aria-label={label} className={cn("w-full", className)}>
      <div className="grid" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
        {stages.map((stage, index) => {
          const isCurrent = index === current;
          return (
            <div key={stage} className="relative flex flex-col items-center px-1 text-center">
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className={cn("absolute top-1.25 right-1/2 left-0 -translate-y-1/2", index <= current ? "h-0.5 bg-foreground" : "h-px bg-border")}
                />
              ) : null}
              {index < last ? (
                <span
                  aria-hidden="true"
                  className={cn("absolute top-1.25 right-0 left-1/2 -translate-y-1/2", index < current ? "h-0.5 bg-foreground" : "h-px bg-border")}
                />
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "relative size-2.5 rounded-full border",
                  isCurrent
                    ? "border-signal bg-signal shadow-[0_0_0_4px_var(--background)]"
                    : index < current
                      ? "border-foreground bg-foreground"
                      : "border-foreground bg-background",
                )}
              />
              <span className={cn("mt-3 meta", isCurrent && "text-foreground")}>{stage}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const COLUMNS = 6;
const ROWS = 4;

function Coverage({ points, label, className }: CoverageSchematic & { className?: string }) {
  const at = (x: number, y: number) => points.find((point) => point.x === x && point.y === y);
  return (
    <div role="img" aria-label={label} className={cn("grid grid-cols-6 gap-y-6", className)}>
      {Array.from({ length: ROWS * COLUMNS }, (_, cell) => {
        const x = cell % COLUMNS;
        const y = Math.floor(cell / COLUMNS);
        const point = at(x, y);
        return (
          <div key={cell} className="flex flex-col items-center gap-2">
            <span
              aria-hidden="true"
              className={cn("rounded-full", point ? "size-2.5 bg-signal" : "size-1 bg-border")}
            />
            {point ? <span className="meta text-center">{point.label}</span> : null}
          </div>
        );
      })}
    </div>
  );
}

/** Horizon at y 78% runs flat to x 45%, then rises in a cubic to x 90%, y 22%, ending at an ember marker. */
const VIEW_W = 1200;
const VIEW_H = 360;
const BASE_Y = VIEW_H * 0.78;
const END = { x: VIEW_W * 0.9, y: VIEW_H * 0.22 };
const PATH = `M0 ${BASE_Y} H${VIEW_W * 0.45} C${VIEW_W * 0.66} ${BASE_Y} ${VIEW_W * 0.74} ${END.y} ${END.x} ${END.y}`;
const SEA = [
  { y: BASE_Y + 22, opacity: 0.2 },
  { y: BASE_Y + 44, opacity: 0.16 },
  { y: BASE_Y + 70, opacity: 0.12 },
] as const;

function DrawnPath({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid meet"
      className={cn("block w-full text-foreground", className)}
    >
      {SEA.map((line) => (
        <line
          key={line.y}
          x1="0"
          x2={VIEW_W}
          y1={line.y}
          y2={line.y}
          stroke="currentColor"
          strokeOpacity={line.opacity}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <line
        x1={END.x}
        x2={END.x}
        y1={END.y}
        y2={BASE_Y}
        className="stroke-signal"
        strokeOpacity="0.5"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={PATH}
        pathLength={1}
        data-draw=""
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={END.x} cy={END.y} r="6" data-draw-marker="" className="fill-signal" />
    </svg>
  );
}
