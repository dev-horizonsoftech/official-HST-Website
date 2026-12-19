import { cn } from "@/lib/utils";
import { Arrow } from "./arrow";

/**
 * The object-card affordance (components.md A3): a 44px circle with an arrow at
 * -45deg. Its parent must carry the `group` class; on the parent's hover or
 * focus-visible the circle fills `signal` and the arrow turns to 0deg.
 * Always decorative: the parent link carries the accessible name.
 */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-motion="transform"
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-input text-foreground",
        "transition-[background-color,border-color,color] duration-(--dur-base) ease-snap",
        "group-hover:border-signal group-hover:bg-signal group-hover:text-signal-fill-foreground",
        "group-focus-visible:border-signal group-focus-visible:bg-signal group-focus-visible:text-signal-fill-foreground",
        className,
      )}
    >
      <Arrow className="duration-(--dur-base) ease-snap -rotate-45 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:rotate-0" />
    </span>
  );
}
