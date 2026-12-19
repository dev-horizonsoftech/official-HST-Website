import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/utils";

type FrameProps<T extends ElementType> = { as?: T } & Omit<ComponentProps<T>, "as">;

/**
 * Cream frame (kora-replica.md section 3): #F5F5E9, radius 40, padding 10, 10px gap
 * between its tiles. The reference's card everywhere: service card, process tray,
 * FAQ, floating hero card. Put one or more `Tile`s inside.
 */
export function CreamFrame<T extends ElementType = "div">({ as, className, ...props }: FrameProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={cn("flex flex-col gap-2.5 rounded-panel bg-cream p-2.5 text-ink", className)} {...props} />;
}

/**
 * Inner tile of a cream frame: #FFFFFA, radius 30, padding 50 (30 below md), gap 30.
 * `compact` drops the padding to 20 for small cards such as the hero search card.
 */
export function Tile<T extends ElementType = "div">({
  as,
  className,
  compact = false,
  ...props
}: FrameProps<T> & { compact?: boolean }) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={cn(
        "flex flex-col rounded-lg bg-tile text-ink",
        compact ? "gap-4 p-5" : "gap-7.5 p-7.5 md:p-12.5",
        className,
      )}
      {...props}
    />
  );
}
