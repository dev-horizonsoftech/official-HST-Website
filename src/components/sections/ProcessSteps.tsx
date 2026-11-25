import type { TitledItem } from "@/content/types";
import { indexLabel, resolveText, shown } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type ProcessStepsProps = {
  /** 3 to 5 steps. Steps with a `confirm` note are dropped. */
  steps: readonly TitledItem[];
};

const columnClass: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Numbered method. Mobile: a vertical list with the numeral on the left.
 * From lg: one row of equal columns under a rule, a signal dot marking step 1.
 */
export function ProcessSteps({ steps }: ProcessStepsProps) {
  const visible = shown(steps);
  if (visible.length === 0) return null;

  return (
    <Reveal
      as="ol"
      stagger
      className={cn("grid grid-cols-1 gap-y-8 lg:gap-x-8 lg:gap-y-0", columnClass[visible.length])}
      itemClassName="relative grid grid-cols-[3rem_1fr] gap-x-4 border-t border-border pt-6 lg:block lg:pt-0"
    >
      {visible.map((step, index) => (
        <div key={step.title} className="contents">
          {index === 0 ? (
            <span
              aria-hidden="true"
              className="absolute -top-px left-0 hidden size-[7px] rounded-full bg-signal shadow-[0_0_0_3px_var(--background)] lg:block"
              style={{ transform: "translate(0, -50%)" }}
            />
          ) : null}
          <span
            aria-hidden="true"
            className="row-span-2 font-display text-h2 text-signal-text [font-variant-numeric:lining-nums_tabular-nums] lg:mt-6 lg:block"
          >
            {indexLabel(index + 1)}
          </span>
          <h3 className="col-start-2 lg:mt-4">{step.title}</h3>
          <p className="col-start-2 mt-3 text-soft">{resolveText(step.body)}</p>
        </div>
      ))}
    </Reveal>
  );
}
