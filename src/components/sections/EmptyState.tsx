import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { BoxedCard } from "@/components/ui/card";
import { HorizonField } from "./Horizon";

type EmptyStateProps = {
  /** At most 48 characters. */
  title: string;
  /** At most 200 characters. */
  body: RichText;
  /**
   * "default" boxed panel; "filtered" (no match, two actions); "error" (the
   * title region is an alert; `primary` is the retry link); "inline" (no box,
   * no field, for asides).
   */
  variant?: "default" | "filtered" | "error" | "inline";
  /** Main action as an accent button. */
  primary?: Link;
  /** Second action as a secondary button. */
  secondary?: Link;
  /** A single arrow link instead of buttons (v1 call sites, inline asides). */
  action?: Link;
  /** Small HorizonField at the top of the box (no marker). */
  field?: boolean;
  /** Heading level for the title (default 3). */
  headingLevel?: 2 | 3;
  className?: string;
};

/** "Nothing here" with a way forward (components.md G9). No illustration. */
export function EmptyState({
  title,
  body,
  variant = "default",
  primary,
  secondary,
  action,
  field = false,
  headingLevel = 3,
  className,
}: EmptyStateProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const inline = variant === "inline";
  const bodyText = resolveText(body);

  const content = (
    <>
      {field && !inline ? <HorizonField variant="compact" marker={null} className="-mx-8 mb-6 h-16 md:h-16 lg:-mx-10 lg:h-16" /> : null}
      <div role={variant === "error" ? "alert" : undefined}>
        <Heading className={inline ? "text-h4" : "text-h3"}>{title}</Heading>
        {bodyText ? <p className={cn("mt-3 max-w-prose text-soft", inline && "text-small")}>{bodyText}</p> : null}
      </div>
      {primary || secondary ? (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {primary ? (
            <ButtonLink href={primary.href} variant="accent" className="w-full sm:w-auto">
              {primary.label}
            </ButtonLink>
          ) : null}
          {secondary ? (
            <ButtonLink href={secondary.href} variant="secondary" className="w-full sm:w-auto">
              {secondary.label}
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
      {action ? (
        <div className={inline ? "mt-3" : "mt-6"}>
          <ArrowLink href={action.href}>{action.label}</ArrowLink>
        </div>
      ) : null}
    </>
  );

  if (inline) return <div className={className}>{content}</div>;
  return <BoxedCard className={cn("max-w-narrow overflow-clip p-8 lg:p-10", className)}>{content}</BoxedCard>;
}
