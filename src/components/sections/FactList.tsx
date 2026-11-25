import type { FactItem } from "@/content/types";
import { confirmed } from "@/lib/content";
import { cn } from "@/lib/utils";

type FactListProps = {
  facts: readonly FactItem[];
  /**
   * "rows" (default): label and value side by side from lg (About company facts).
   * "stacked": label above value at every width (narrow asides, Contact).
   */
  layout?: "rows" | "stacked";
};

/**
 * Company facts as a <dl>. Any value (or link) that is unconfirmed is dropped;
 * renders nothing when no fact is confirmed.
 */
export function FactList({ facts, layout = "rows" }: FactListProps) {
  const visible = facts
    .map((fact) => ({ label: fact.label, value: confirmed(fact.value), href: confirmed(fact.href) }))
    .filter((fact): fact is { label: string; value: string; href: string | undefined } => Boolean(fact.value));

  if (visible.length === 0) return null;

  return (
    <dl>
      {visible.map((fact) => (
        <div
          key={fact.label}
          className={cn(
            "border-t border-border py-4",
            layout === "rows" && "lg:grid lg:grid-cols-12 lg:gap-x-8",
          )}
        >
          <dt className={cn("eyebrow", layout === "rows" && "lg:col-span-3 lg:pt-1.5")}>{fact.label}</dt>
          <dd className={cn("mt-2 text-body", layout === "rows" && "lg:col-span-6 lg:mt-0")}>
            {fact.href ? (
              <a href={fact.href} className="underline decoration-signal decoration-1 underline-offset-[0.22em] hover:decoration-2">
                {fact.value}
              </a>
            ) : (
              fact.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
