import type { RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  /** id of the h2; pass the same value to Section `labelledBy`. */
  id: string;
  title: string;
  eyebrow?: string;
  /** Index numeral shown before the eyebrow, e.g. "01". */
  index?: string;
  lead?: RichText;
  /** "stack" (default) or "split" (title left, lead right, from lg). */
  align?: "stack" | "split";
  className?: string;
};

/**
 * Section heading block (h2). The content below it should start
 * `mt-12 lg:mt-16` (exported as `sectionContentSpacing`).
 */
export function SectionHeading({ id, title, eyebrow, index, lead, align = "stack", className }: SectionHeadingProps) {
  const leadText = resolveText(lead);
  const hasEyebrow = Boolean(eyebrow || index);

  return (
    <div
      className={cn(
        align === "split" && "lg:grid lg:grid-cols-12 lg:gap-x-8",
        className,
      )}
    >
      <div className={cn(align === "split" && "lg:col-span-6")}>
        {hasEyebrow ? <Eyebrow index={index}>{eyebrow}</Eyebrow> : null}
        <h2 id={id} className={cn("max-w-[24ch]", hasEyebrow && "mt-4")}>
          {title}
        </h2>
      </div>
      {leadText ? (
        <p
          className={cn(
            "mt-5 max-w-measure text-lead text-soft",
            align === "split" && "lg:col-span-5 lg:col-start-8 lg:mt-0",
            align === "split" && hasEyebrow && "lg:pt-8",
          )}
        >
          {leadText}
        </p>
      ) : null}
    </div>
  );
}

/** Space between a SectionHeading and the section's content. */
export const sectionContentSpacing = "mt-12 lg:mt-16";
