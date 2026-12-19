import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HighlightProps = {
  /** The marked phrase: at most 4 words, 28 characters. One per page. */
  children: ReactNode;
  /**
   * "load": wipes once on page load (hero h1 only).
   * "reveal" (default): wipes when its enclosing `[data-reveal]` block is revealed.
   */
  trigger?: "load" | "reveal";
  className?: string;
};

/**
 * The one highlighted phrase per page (components.md A7, motion.md 3.3). CSS only:
 * the `ember-mark` fill wipes left to right; text stays ink at full opacity.
 * Fully marked without JS and under reduced motion.
 */
export function Highlight({ children, trigger = "reveal", className }: HighlightProps) {
  return (
    <mark data-mark={trigger} className={cn("bg-transparent", className)}>
      {children}
    </mark>
  );
}
