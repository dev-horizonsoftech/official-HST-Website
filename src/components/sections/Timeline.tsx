import type { Gated, RichText } from "@/content/types";
import { resolveText, shown } from "@/lib/content";
import { cn } from "@/lib/utils";

export type Milestone = Gated & {
  year: string;
  title: string;
  body: RichText;
};

type TimelineProps = {
  milestones: readonly Milestone[];
};

const columnClass: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/**
 * Company milestones (About). Only confirmed milestones count, and the
 * component renders nothing unless at least three are confirmed. The latest
 * milestone's dot is the accent: the present.
 */
export function Timeline({ milestones }: TimelineProps) {
  const visible = shown(milestones);
  if (visible.length < 3) return null;
  const last = visible.length - 1;

  return (
    <ol
      className={cn(
        "relative grid grid-cols-1 gap-y-10 border-l border-border pl-8 lg:grid lg:gap-x-8 lg:border-t lg:border-l-0 lg:pl-0",
        columnClass[visible.length] ?? "lg:grid-cols-6",
      )}
    >
      {visible.map((milestone, index) => (
        <li key={`${milestone.year}-${milestone.title}`} className="relative lg:pt-6">
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-1.5 -left-8 rounded-full lg:top-0 lg:left-0",
              index === last ? "size-[9px] bg-signal" : "size-[7px] bg-foreground",
            )}
            style={{ transform: "translate(-50%, -50%)" }}
          />
          <p className="font-mono text-meta text-signal-text">{milestone.year}</p>
          <h3 className="mt-2 lg:mt-6">{milestone.title}</h3>
          <p className="mt-2 text-soft">{resolveText(milestone.body)}</p>
        </li>
      ))}
    </ol>
  );
}
