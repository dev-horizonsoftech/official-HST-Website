import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/arrow-link";
import { BoxedCard } from "@/components/ui/card";

type EmptyStateProps = {
  title: string;
  body: RichText;
  action?: Link;
  /** Heading level for the title (default 3). */
  headingLevel?: 2 | 3;
  className?: string;
};

/** A boxed "nothing here yet" panel with one way forward (Careers, 404). No illustration. */
export function EmptyState({ title, body, action, headingLevel = 3, className }: EmptyStateProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <BoxedCard className={cn("max-w-narrow p-10 lg:p-10", className)}>
      <Heading className="text-h3">{title}</Heading>
      <p className="mt-3 max-w-prose text-soft">{resolveText(body)}</p>
      {action ? (
        <div className="mt-6">
          <ArrowLink href={action.href}>{action.label}</ArrowLink>
        </div>
      ) : null}
    </BoxedCard>
  );
}
