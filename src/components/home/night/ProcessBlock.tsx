import { cn } from "@/lib/utils";
import { BlockHead, Hairlines, toneClass } from "./Block";
import { Grain } from "./Grain";
import { ProcessTabs, type ProcessStep } from "./ProcessTabs";

export type ProcessBlockProps = {
  head: { id: string; label: string; title: string; blurb?: string };
  /** Resolved steps (title and plain-text body). */
  steps: readonly ProcessStep[];
  /** aria-label of the tab list. */
  tabsLabel: string;
  /** "Step {n} of {total}". */
  stepOf: string;
  /** Square chip under each step's text. */
  chip?: string;
};

/**
 * ProcessBlock (Home block C, made reusable; pages.md 1.3), night: the head at x = 390 (label
 * top 200), the full-width tab bar 105 below the blurb, one tab per step, and the panel at
 * x = 760 with the step text at 40/46 and the chip. Renders nothing without steps.
 */
export function ProcessBlock({ head, steps, tabsLabel, stepOf, chip }: ProcessBlockProps) {
  if (steps.length === 0) return null;

  return (
    <section
      aria-labelledby={head.id}
      data-theme="night"
      className={cn(
        toneClass.night,
        "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[200px] lg:pb-[160px]",
      )}
    >
      <Grain />
      <BlockHead
        id={head.id}
        tone="night"
        label={head.label}
        title={head.title}
        blurb={head.blurb}
        className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0"
      />
      <div className="mt-14 lg:mt-[78px]">
        <ProcessTabs steps={steps} label={tabsLabel} stepOf={stepOf} chip={chip} />
      </div>
      <Hairlines tone="night" />
    </section>
  );
}
