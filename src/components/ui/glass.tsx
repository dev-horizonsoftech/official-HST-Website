import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Glass card (kora-replica.md section 1): 35% white (or `tone="grey"` 45% #E3E3E3),
 * 10px backdrop blur, 1px 75% white ring, radius 30. Static: the blur never animates.
 * Text on it is the photo text colour; check contrast against the image behind.
 */
export function GlassCard({ className, tone = "white", ...props }: ComponentProps<"div"> & { tone?: "white" | "grey" }) {
  return (
    <div
      className={cn(
        "rounded-lg shadow-ring-glass backdrop-blur-[10px]",
        tone === "white" ? "bg-glass" : "bg-glass-grey",
        className,
      )}
      {...props}
    />
  );
}
