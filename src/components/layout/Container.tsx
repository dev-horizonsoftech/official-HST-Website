import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Page-width container: 1280px content plus gutters. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[calc(var(--container-page)+2*var(--spacing-gutter))] px-gutter", className)}
      {...props}
    />
  );
}
