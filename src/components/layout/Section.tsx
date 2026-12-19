import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export type Surface = "paper" | "stone" | "ink" | "ember" | "sky";

type SectionProps = {
  /**
   * paper (default) is the page. stone, ink, ember and sky (the Low-sun artwork) render as a framed panel
   * inset from the viewport edge (`panel-frame`); full-bleed bands are retired.
   * At most one ember surface per page.
   */
  surface?: Surface;
  /** Bottom spacing only: `pb-section` (default), `pb-section-sm`, or none. The header offset lives on `main`. */
  spacing?: "default" | "sm" | "none";
  id?: string;
  /** id of the section's heading, for aria-labelledby. */
  labelledBy?: string;
  /** Skip the Container so children can go full-bleed (they place their own Container). */
  bleed?: boolean;
  /** Panel scales 0.96 to 1 as it enters (CSS view timeline). Default: on for every non-stone surface. */
  rise?: boolean;
  className?: string;
  /** Class for the framed panel (non-paper surfaces only). */
  panelClassName?: string;
  children: ReactNode;
};

const surfaceClass: Record<Exclude<Surface, "paper">, string> = {
  stone: "surface-stone",
  ink: "surface-ink",
  ember: "surface-ember",
  sky: "surface-sky art-horizon",
};

const spacingClass = {
  default: "pb-section",
  sm: "pb-section-sm",
  none: undefined,
} as const;

/**
 * Every page section (components.md C4). Sections carry bottom spacing only, so
 * a section hidden for an unconfirmed fact leaves no double gap. Panels carry
 * their own `py-section` inside.
 */
export function Section({
  surface = "paper",
  spacing = "default",
  id,
  labelledBy,
  bleed = false,
  rise,
  className,
  panelClassName,
  children,
}: SectionProps) {
  const content = bleed ? children : <Container>{children}</Container>;

  if (surface === "paper") {
    return (
      <section id={id} aria-labelledby={labelledBy} className={cn(spacingClass[spacing], className)}>
        {content}
      </section>
    );
  }

  const shouldRise = rise ?? surface !== "stone";
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(spacingClass[spacing], className)}>
      <div
        data-rise={shouldRise ? "" : undefined}
        className={cn("panel-frame py-section", surfaceClass[surface], panelClassName)}
      >
        {content}
      </div>
    </section>
  );
}
