import { cn } from "@/lib/utils";
import type { Tone } from "./Block";

export type FactRow = {
  label: string;
  value: string;
  /** mailto: or tel: only. */
  href?: string;
};

export type FactRailProps = {
  /** Accessible name of the rail. */
  label: string;
  facts: readonly FactRow[];
  tone?: Tone;
  /** Sticky in column 1 from lg (the job page); false for plain fact rows (About). */
  sticky?: boolean;
};

const ink: Record<Tone, { line: string; soft: string }> = {
  night: { line: "border-night-line", soft: "text-on-night/85" },
  day: { line: "border-day-line", soft: "text-on-day/90" },
};

/**
 * FactRail (NEW; pages.md 1.6): fact rows under 1px lines, the label in mono 13, the value at
 * 16/24. Sits in column 1 (Prose's `aside`), sticky from lg. Renders nothing without facts.
 */
export function FactRail({ label, facts, tone = "day", sticky = true }: FactRailProps) {
  if (facts.length === 0) return null;
  const c = ink[tone];

  return (
    <aside aria-label={label} className="mb-14 px-5 md:px-6 lg:mb-0 lg:px-10">
      <dl className={cn("border-b", c.line, sticky && "lg:sticky lg:top-28")}>
        {facts.map((fact) => (
          <div key={fact.label} className={cn("border-t py-5", c.line)}>
            <dt
              className={cn(
                "font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] uppercase",
                c.soft,
              )}
            >
              {fact.label}
            </dt>
            <dd className="mt-2 text-base/6 font-normal">
              {fact.href ? (
                <a href={fact.href} className="break-words underline underline-offset-4">
                  {fact.value}
                </a>
              ) : (
                fact.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
