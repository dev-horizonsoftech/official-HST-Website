import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  /** Leading 6px signal dot (components.md A6). */
  dot?: boolean;
  /** Index numeral before the label, e.g. "01" (v1 pages; prefer `dot`). */
  index?: string;
  children: ReactNode;
  className?: string;
};

/** Sentence-case label above a heading (style from the `eyebrow` token). At most 32 characters. */
export function Eyebrow({ dot = false, index, children, className }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-2", className)}>
      {dot ? <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-signal" /> : null}
      {index ? <span className="text-signal-text tabular">{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}

/**
 * Index numeral ("01"). `size="h3"` (default) is serif at h3 size in accent
 * text; `size="title"` is the 24px+ version in ember (large text), for card top rows.
 */
export function IndexNumeral({
  children,
  size = "h3",
  className,
}: {
  children: ReactNode;
  size?: "h3" | "title";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "block font-display tabular",
        size === "title" ? "text-title text-signal-text md:text-signal" : "text-h3 font-normal text-signal-text",
        className,
      )}
    >
      {children}
    </span>
  );
}
