import type { CSSProperties } from "react";
import type { Gated, Link, RichText } from "@/content/types";
import { indexLabel, resolveText, shown } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Schematic, type CoverageSchematic, type PipelineSchematic } from "./Schematic";

/** One card in the stack. Serializable: the drawing is data, not a component. */
export type StackItem = Gated & {
  /** At most 40 characters. */
  title: string;
  /** At most 320 characters. */
  body: RichText;
  /** Up to 5 terms, each at most 32 characters. */
  terms?: readonly string[];
  /** Optional link under the body (at most 32 characters). */
  link?: Link;
  /** Optional drawing in a stone panel on the right (lg). */
  schematic?: PipelineSchematic | CoverageSchematic;
};

type StackingCardsProps = {
  items: readonly StackItem[];
  className?: string;
};

type CardVars = CSSProperties & Record<`--${string}`, number>;

/**
 * Sticky stacking cards (components.md F2, motion.md 3.8): 3 to 5 cards, each
 * `li` sticky (its containing block is the list) 16px lower than the one before, so later cards cover earlier ones.
 * Plain CSS sticky at 1024 x 700 and up; normal flow below that and under
 * reduced motion. Every card is white so the stack reads as one deck. Items with
 * a `confirm` note are dropped; fewer than 3 renders nothing.
 */
export function StackingCards({ items, className }: StackingCardsProps) {
  const visible = shown(items);
  if (visible.length < 3) return null;

  return (
    <ol className={cn("flex flex-col gap-6", className)}>
      {visible.map((item, index) => (
        <li key={item.title} data-stack-card="" style={{ "--i": index } as CardVars}>
          <article
            className="grid gap-y-10 rounded-panel bg-card p-8 lg:min-h-[clamp(28rem,70svh,40rem)] lg:grid-cols-12 lg:gap-x-8 lg:p-12"
          >
            <div className="lg:col-span-6">
              <span aria-hidden="true" className="block text-numeral text-signal tabular">
                {indexLabel(index + 1)}
              </span>
              <h3 className="mt-6 text-title">{item.title}</h3>
              <p className="mt-4 max-w-prose text-body text-soft">{resolveText(item.body)}</p>
              {item.terms && item.terms.length > 0 ? (
                <ul className="mt-6 border-t border-line">
                  {item.terms.map((term) => (
                    <li key={term} className="flex items-center gap-3 border-b border-line py-3 text-small">
                      <span aria-hidden="true" className="h-px w-3 bg-signal" />
                      {term}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.link ? (
                <div className="mt-6">
                  <ArrowLink href={item.link.href}>{item.link.label}</ArrowLink>
                </div>
              ) : null}
            </div>
            {item.schematic ? (
              <div className="flex aspect-[4/3] items-center rounded-lg bg-surface p-6 lg:col-span-5 lg:col-start-8 lg:self-center">
                <Schematic {...item.schematic} className="w-full" />
              </div>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
