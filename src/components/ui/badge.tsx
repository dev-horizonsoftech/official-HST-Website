import type { ComponentProps } from "react";
import NextLink from "next/link";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Badges label facts (components.md A4): a role's "New", "Closed", skill area.
 * Never decorative, never interactive. Label at most 18 characters.
 */
export const badgeVariants = cva("inline-flex h-6 items-center rounded-full px-2.5 eyebrow", {
  variants: {
    variant: {
      neutral: "bg-stone text-ink-soft",
      /** Only "New". */
      accent: "bg-ember-soft text-ember-strong",
      outline: "border border-input text-soft",
      success: "bg-success-soft text-success",
      error: "bg-error-soft text-error",
      /** On ink surfaces. */
      ink: "bg-ink-raised text-paper",
    },
  },
  defaultVariants: { variant: "neutral" },
});

export function Badge({ className, variant, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

type ChipProps = {
  /** The applied filter's label, at most 28 characters. */
  label: string;
  /** URL of the same search without this filter (works without JavaScript). */
  removeHref: string;
  /** Accessible name of the remove control, e.g. "Remove Contract". */
  removeLabel: string;
  className?: string;
};

/**
 * An applied filter with a 28px remove control (components.md A4). The remove
 * control is a link to the search without this filter, so it works as a plain
 * GET without JavaScript and as a client navigation with it.
 */
export function Chip({ label, removeHref, removeLabel, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border border-input bg-surface pr-1 pl-3.5 text-small font-medium text-foreground",
        "transition-colors duration-(--dur-instant) ease-snap hover:border-foreground",
        className,
      )}
    >
      {label}
      <NextLink
        href={removeHref}
        scroll={false}
        aria-label={removeLabel}
        className="relative inline-flex size-7 items-center justify-center rounded-full text-soft transition-colors duration-(--dur-instant) hover:bg-accent hover:text-foreground before:absolute before:-inset-2"
      >
        <X aria-hidden="true" focusable="false" size={14} strokeWidth={1.75} />
      </NextLink>
    </span>
  );
}
