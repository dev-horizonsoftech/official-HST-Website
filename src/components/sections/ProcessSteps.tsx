import type { Link, TitledItem } from "@/content/types";
import { indexLabel, isUnconfirmed, revealed } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import { RichTextView } from "./RichTextView";
import { UnconfirmedTag } from "./Unconfirmed";

type ProcessStepsIntro = {
  /** id of the intro h2 (pass it to Section `labelledBy`). */
  id: string;
  eyebrow?: string;
  /** At most 50 characters. */
  title: string;
  /** At most 200 characters. */
  lead?: string;
  action?: Link;
};

type ProcessStepsProps = {
  /** 3 to 5 steps. Steps with a `confirm` note are dropped; fewer than 3 confirmed renders nothing. */
  steps: readonly TitledItem[];
  /**
   * "sticky-intro" (default when `intro` is given): intro in lg cols 1-4, sticky
   * at lg; steps in cols 6-12. "row" (default without intro): one row of
   * columns at lg, for short uses inside a DarkBand.
   */
  variant?: "sticky-intro" | "row";
  intro?: ProcessStepsIntro;
  /** No entrance stagger (task surfaces). */
  still?: boolean;
};

const rowColumns: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/** Numbered method with display numerals (components.md G4). */
export function ProcessSteps({ steps, variant, intro, still = false }: ProcessStepsProps) {
  const visible = revealed(steps);
  if (visible.length < 3) return null;
  const layout = variant ?? (intro ? "sticky-intro" : "row");

  const items = visible.map((step, index) => (
    <div key={step.title} className="contents">
      <span aria-hidden="true" className="row-span-2 font-display text-numeral text-signal tabular lg:block">
        {indexLabel(index + 1)}
      </span>
      <h3 className="self-end lg:mt-4">
        {step.title}
        {isUnconfirmed(step) ? (
          <>
            {" "}
            <UnconfirmedTag />
          </>
        ) : null}
      </h3>
      <p className="col-start-2 mt-3 text-soft">
        <RichTextView text={step.body} />
      </p>
      {step.note ? (
        <p className="col-start-2 mt-3 text-small">
          <span className="font-semibold">{step.note.label}</span> <RichTextView text={step.note.text} />
        </p>
      ) : null}
    </div>
  ));
  const itemClass = "grid grid-cols-[auto_1fr] gap-x-6 border-t border-border pt-6 pb-10 lg:block";

  const list = still ? (
    <ol className={cn(layout === "row" && cn("grid grid-cols-1 lg:gap-x-8", rowColumns[visible.length]))}>
      {items.map((item, index) => (
        <li key={index} className={itemClass}>
          {item}
        </li>
      ))}
    </ol>
  ) : (
    <Reveal
      as="ol"
      stagger
      className={cn(layout === "row" && cn("grid grid-cols-1 lg:gap-x-8", rowColumns[visible.length]))}
      itemClassName={itemClass}
    >
      {items}
    </Reveal>
  );

  if (layout === "row" || !intro) return list;

  return (
    <div className="grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8">
      <div className="col-span-4 md:col-span-8 lg:sticky lg:top-[calc(var(--spacing-header-offset)+2rem)] lg:col-span-4 lg:self-start">
        {intro.eyebrow ? <Eyebrow dot>{intro.eyebrow}</Eyebrow> : null}
        <h2 id={intro.id} className={cn("max-w-[16ch]", intro.eyebrow && "mt-4")}>
          {intro.title}
        </h2>
        {intro.lead ? <p className="mt-5 max-w-measure text-lead text-soft">{intro.lead}</p> : null}
        {intro.action ? (
          <ButtonLink href={intro.action.href} variant="secondary" arrow className="mt-8">
            {intro.action.label}
          </ButtonLink>
        ) : null}
      </div>
      <div className="col-span-4 mt-12 md:col-span-8 lg:col-span-7 lg:col-start-6 lg:mt-0">{list}</div>
    </div>
  );
}
