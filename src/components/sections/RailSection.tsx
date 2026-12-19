import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "./Eyebrow";
import { StickyAsk, type StickyAskProps } from "./StickyAsk";

type RailSectionProps = {
  /** Section id; the h2 gets `${id}-title`. */
  id: string;
  eyebrow?: string;
  /** At most 60 characters. */
  title: string;
  /** "In short" box: exactly 3 points, each at most 90 characters. */
  inShort?: { label: string; points: readonly string[] };
  /** Rail sticks at lg (default true). Pass false when the body is short. */
  sticky?: boolean;
  /** StickyAsk aside under the rail (lg only, and only when sticky). */
  ask?: Omit<Extract<StickyAskProps, { variant: "aside" }>, "variant">;
  /** Word reveal on the h2 and block reveal on the body (default true; false on job and legal pages). */
  reveal?: boolean;
  /** Prose, FactRows, FaqList, CapabilityList or a ProcessSteps list. */
  children: ReactNode;
};

/** Heading in a left rail, a narrow text column on the right (components.md G3). */
export function RailSection({ id, eyebrow, title, inShort, sticky = true, ask, reveal = true, children }: RailSectionProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} labelledBy={titleId}>
      <div className="grid grid-cols-4 gap-x-4 border-t-2 border-rule pt-8 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8 lg:pt-10">
        <div
          className={cn(
            "col-span-4 md:col-span-8 lg:col-span-4",
            sticky && "lg:sticky lg:top-[calc(var(--spacing-header-offset)+1rem)] lg:self-start",
          )}
        >
          {eyebrow ? <Eyebrow dot>{eyebrow}</Eyebrow> : null}
          {reveal ? (
            <TextReveal id={titleId} text={title} className={cn("max-w-[18ch]", eyebrow && "mt-4")} />
          ) : (
            <h2 id={titleId} className={cn("max-w-[18ch]", eyebrow && "mt-4")}>
              {title}
            </h2>
          )}
          {inShort && inShort.points.length > 0 ? (
            <div className="mt-8 rounded-lg bg-stone p-5">
              <p className="eyebrow">{inShort.label}</p>
              <ul className="mt-4 flex flex-col gap-3 text-small">
                {inShort.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-6 before:absolute before:top-[0.75em] before:left-0 before:h-0.5 before:w-3 before:bg-signal"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {ask && sticky ? <StickyAsk variant="aside" {...ask} className="static mt-8" /> : null}
        </div>
        <div className="col-span-4 mt-10 max-w-prose md:col-span-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {reveal ? <Reveal delay={0.12}>{children}</Reveal> : children}
        </div>
      </div>
    </Section>
  );
}
