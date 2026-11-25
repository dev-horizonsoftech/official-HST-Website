import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Badges label facts (location, job type). Never decorative. */
export const badgeVariants = cva(
  "inline-flex h-6 items-center rounded-xs px-2 font-mono text-eyebrow tracking-[0.06em] uppercase",
  {
    variants: {
      variant: {
        neutral: "bg-stone text-ink-soft",
        accent: "bg-ember-soft text-ember-strong",
        outline: "border border-input text-soft",
        success: "bg-success-soft text-success",
        error: "bg-error-soft text-error",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export function Badge({ className, variant, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
