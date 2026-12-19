import type { CSSProperties } from "react";
import type { FactItem } from "@/content/types";
import { revealFact } from "@/lib/content";
import { cn } from "@/lib/utils";
import { UnconfirmedTag } from "./Unconfirmed";

type FactRowsVariant = "rows" | "strip" | "display";

type FactRowsProps = {
  /** Label at most 20 characters, value at most 60 (display: 24). */
  facts: readonly FactItem[];
  /**
   * "rows" (default): label beside value from `sm`, label above value below it.
   * "strip": 2-up, then one column per fact at lg with hairlines between (job facts, hero facts).
   * "display": serif values in 3 columns (confirmed facts on a DarkBand).
   * strip and display need 3 confirmed facts; with fewer they fall back to rows.
   */
  variant?: FactRowsVariant;
  /** rows only: label above value at every width (narrow asides). */
  stacked?: boolean;
  /** No entrance reveal (job pages, forms, asides: task surfaces are still). */
  still?: boolean;
  className?: string;
};

type Visible = { label: string; value: string; href: string | undefined; unconfirmed: boolean };

const stripColumns: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/**
 * Label and value rows as a real dl (components.md G2): the honest substitute
 * for a stats band. Unconfirmed values (and links) are dropped; with no
 * confirmed fact it renders nothing.
 */
export function FactRows({ facts, variant = "rows", stacked = false, still = false, className }: FactRowsProps) {
  const visible = facts
    .map((fact) => {
      const value = revealFact(fact.value);
      return { label: fact.label, value: value?.value, href: revealFact(fact.href)?.value, unconfirmed: value?.unconfirmed ?? false };
    })
    .filter((fact): fact is Visible => Boolean(fact.value));

  if (visible.length === 0) return null;
  const layout: FactRowsVariant = variant !== "rows" && visible.length < 3 ? "rows" : variant;
  const group = !still && layout !== "rows";

  return (
    <dl
      data-reveal={still ? undefined : group ? "group" : "up"}
      className={cn(
        "border-t-2 border-rule",
        layout === "strip" && cn("grid grid-cols-2 lg:border-b lg:border-border", stripColumns[Math.min(visible.length, 6)]),
        layout === "display" && "grid md:grid-cols-3 md:gap-x-8",
        className,
      )}
    >
      {visible.map((fact, index) => (
        <div
          key={fact.label}
          data-reveal-item={group ? "" : undefined}
          style={group ? ({ "--i": index } as CSSProperties) : undefined}
          className={cn(
            "border-b border-border py-4",
            layout === "rows" && !stacked && "sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-6",
            layout === "strip" &&
              "pr-4 even:pl-4 even:border-l lg:border-b-0 lg:border-l lg:px-5 lg:even:pl-5 lg:first:border-l-0 lg:first:pl-0",
            layout === "display" && "py-6",
          )}
        >
          <dt className="label text-soft">{fact.label}</dt>
          <dd
            className={cn(
              layout === "rows" ? (stacked ? "mt-1" : "mt-1 sm:mt-0") : "mt-2",
              layout === "strip" ? "text-body font-medium" : layout === "display" ? "font-display text-h2" : "text-body",
            )}
          >
            {fact.href ? (
              <a
                href={fact.href}
                className="underline decoration-signal decoration-1 underline-offset-[0.22em] hover:decoration-2"
              >
                {fact.value}
              </a>
            ) : (
              fact.value
            )}
            {fact.unconfirmed ? (
              <>
                {" "}
                <UnconfirmedTag />
              </>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * v1 name, kept until part 2 pages switch (build plan 0). `layout="stacked"`
 * maps to FactRows `stacked`.
 */
export function FactList({ facts, layout = "rows" }: { facts: readonly FactItem[]; layout?: "rows" | "stacked" }) {
  return <FactRows facts={facts} stacked={layout === "stacked"} />;
}
