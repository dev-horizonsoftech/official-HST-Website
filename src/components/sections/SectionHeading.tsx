import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/motion/TextReveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  /** id of the h2; pass the same value to Section `labelledBy`. */
  id: string;
  /** At most 70 characters. */
  title: string;
  eyebrow?: string;
  /** Leading signal dot on the eyebrow. */
  eyebrowDot?: boolean;
  /** Index numeral before the eyebrow, e.g. "01" (v1 pages). */
  index?: string;
  /** At most 220 characters. */
  lead?: RichText;
  /** "stack" (default) or "split" (title left, lead right, from lg). */
  align?: "stack" | "split";
  /**
   * "split-tone": `titleMuted` (at most 40 characters) follows the title in the
   * soft text colour, static (no word reveal).
   */
  tone?: "default" | "split-tone";
  titleMuted?: string;
  /** Word reveal on the h2 (default true). Pass false on job, form and legal pages. */
  reveal?: boolean;
  /**
   * Link at the bottom right from lg ("All jobs"). Below lg it is hidden here:
   * render `<SectionAction>` after the section's content.
   */
  action?: Link;
  className?: string;
};

/**
 * Section heading block (components.md D4). The content below it should start
 * `mt-12 lg:mt-16` (exported as `sectionContentSpacing`).
 */
export function SectionHeading({
  id,
  title,
  eyebrow,
  eyebrowDot = false,
  index,
  lead,
  align = "stack",
  tone = "default",
  titleMuted,
  reveal = true,
  action,
  className,
}: SectionHeadingProps) {
  const leadText = resolveText(lead);
  const hasEyebrow = Boolean(eyebrow || index);
  const headingClass = cn("max-w-[24ch]", hasEyebrow && "mt-4");
  const splitTone = tone === "split-tone" && Boolean(titleMuted);

  return (
    <div className={cn((align === "split" || action) && "lg:grid lg:grid-cols-12 lg:gap-x-8", className)}>
      <div className={cn(align === "split" ? "lg:col-span-6" : action ? "lg:col-span-9" : undefined)}>
        {hasEyebrow ? (
          <Eyebrow dot={eyebrowDot} index={index}>
            {eyebrow}
          </Eyebrow>
        ) : null}
        {splitTone ? (
          <h2 id={id} className={headingClass}>
            {title} <span className="text-soft">{titleMuted}</span>
          </h2>
        ) : reveal ? (
          <TextReveal id={id} text={title} className={headingClass} />
        ) : (
          <h2 id={id} className={headingClass}>
            {title}
          </h2>
        )}
        {leadText && align === "stack" ? <p className="mt-5 max-w-measure text-lead text-soft">{leadText}</p> : null}
      </div>
      {leadText && align === "split" ? (
        <p className={cn("mt-5 max-w-measure text-lead text-soft lg:col-span-5 lg:col-start-8 lg:mt-0", hasEyebrow && "lg:pt-8")}>
          {leadText}
        </p>
      ) : null}
      {action ? (
        <div className="hidden lg:col-span-3 lg:flex lg:items-end lg:justify-end">
          <ArrowLink href={action.href}>{action.label}</ArrowLink>
        </div>
      ) : null}
    </div>
  );
}

/** The SectionHeading `action` below lg: place it after the section's content. */
export function SectionAction({ action, className }: { action: Link | undefined; className?: string }) {
  if (!action) return null;
  return (
    <div className={cn("mt-8 lg:hidden", className)}>
      <ArrowLink href={action.href}>{action.label}</ArrowLink>
    </div>
  );
}

/** Space between a SectionHeading and the section's content. */
export const sectionContentSpacing = "mt-12 lg:mt-16";
