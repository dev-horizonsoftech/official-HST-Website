import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The 4 / 8 / 12 column page grid. */
export function Grid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8", className)}
      {...props}
    />
  );
}
