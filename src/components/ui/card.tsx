import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * BoxedCard (design-system section 8, Card 2): job listings, contact aside,
 * form panels. No shadow, no lift. Add `interactive` when the card is a link.
 */
export function BoxedCard({
  className,
  interactive = false,
  ...props
}: ComponentProps<"div"> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-transparent bg-card p-6 text-card-foreground lg:p-8",
        interactive && "transition-colors duration-(--dur-instant) ease-out hover:border-foreground",
        className,
      )}
      {...props}
    />
  );
}
