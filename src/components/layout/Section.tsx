import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export type Surface = "paper" | "stone" | "ink";

type SectionProps = {
  /** paper (default), stone (`.surface-stone`) or ink (`.surface-ink`). */
  surface?: Surface;
  /** Vertical padding: `py-section` (default), `py-section-sm`, or none. */
  spacing?: "default" | "sm" | "none";
  id?: string;
  /** id of the section's heading, for aria-labelledby. */
  labelledBy?: string;
  /** Skip the Container so children can go full-bleed (they place their own Container). */
  bleed?: boolean;
  className?: string;
  children: ReactNode;
};

const surfaceClass: Record<Surface, string | undefined> = {
  paper: undefined,
  stone: "surface-stone",
  ink: "surface-ink",
};

const spacingClass = {
  default: "py-section",
  sm: "py-section-sm",
  none: undefined,
} as const;

/**
 * Every page section. Adjacent sections are separated by a surface change or a
 * HorizonRule, never both and never neither (design-system section 4).
 */
export function Section({
  surface = "paper",
  spacing = "default",
  id,
  labelledBy,
  bleed = false,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(surfaceClass[surface], spacingClass[spacing], className)}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
