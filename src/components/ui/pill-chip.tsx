import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Chip (kora-replica.md section 3): radius 30, 13px label weight 600.
 * - `tile`: white chip on a cream tile; `hairline`: #E6E6E6 chip;
 * - `glass`: 35% white on a photo, padding 10/13/10/10, height 40;
 * - `ink`: dark chip (tags such as "New").
 * Static label only; interactive chips are buttons or links that reuse `chipClass`.
 */
export const chipTones = {
  tile: "bg-white text-ink",
  hairline: "bg-hairline text-ink",
  glass: "h-10 bg-glass py-2.5 pr-3.25 pl-2.5 text-tile backdrop-blur-[10px]",
  ink: "bg-ink text-cream",
} as const;

export function chipClass(tone: keyof typeof chipTones = "tile"): string {
  return cn("inline-flex h-8 items-center gap-2 rounded-md px-3 text-small whitespace-nowrap", chipTones[tone]);
}

export function PillChip({ tone = "tile", className, ...props }: ComponentProps<"span"> & { tone?: keyof typeof chipTones }) {
  return <span className={cn(chipClass(tone), className)} {...props} />;
}
