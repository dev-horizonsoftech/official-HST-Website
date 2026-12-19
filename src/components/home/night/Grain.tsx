import { GRAIN_LAYER, GRAIN_TILE } from "@/components/layout/NightLayers";
import { cn } from "@/lib/utils";

/**
 * The grain layer over every v3 section, above its content (HS-080; the tile and its layer
 * classes live once, in src/components/layout/NightLayers.tsx). The parent is `relative isolate`.
 */
export function Grain({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn(GRAIN_LAYER, className)} style={{ backgroundImage: GRAIN_TILE }} />;
}
