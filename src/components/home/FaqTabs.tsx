"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type FaqTabItem = { question: string; answer: ReactNode };
export type FaqTab = { key: string; label: string; items: FaqTabItem[] };

/**
 * Reference A's FAQ box (measured live): cream frame 600 wide (radius 40, padding
 * 10, gap 10); a centred row of 38px tab pills, the active one green with an ink
 * label; then items with radius 30 and 25px padding: 17px question, 20px cream
 * plus at the right, 15px answer 500 wide. The first item starts open and the open
 * item is white, closed ones #FFFFFA.
 *
 * Unlike the reference it is fully keyboard operable: tabs follow the ARIA tabs
 * pattern (arrows, Home, End), items are buttons with aria-expanded. Before
 * hydration (and without JS) every tab and every answer is shown, so all of it is
 * readable. Height change is instant; the answer fades and rises 8px (transform and
 * opacity only) where the reference animates height.
 */
const noop = () => () => {};

export function FaqTabs({ tabs, label }: { tabs: FaqTab[]; label: string }) {
  const base = useId();
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<string | null>(tabs[0]?.items[0] ? `0-0` : null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  /** False in the server HTML and before hydration, so everything is shown without JS. */
  const ready = useSyncExternalStore(noop, () => true, () => false);

  function select(index: number) {
    setTab(index);
    setOpen(tabs[index]?.items[0] ? `${index}-0` : null);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-2.5">
      {tabs.length > 1 && ready ? (
        <div role="tablist" aria-label={label} className="flex flex-wrap justify-center gap-1.25">
          {tabs.map((item, index) => {
            const selected = index === tab;
            return (
              <button
                key={item.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${base}-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "inline-flex h-9.5 items-center rounded-md px-3.25 text-small text-ink transition-colors duration-(--dur-base) ease-snap",
                  selected ? "bg-green" : "hover:bg-tile",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {tabs.map((item, index) => (
        <div
          key={item.key}
          role={tabs.length > 1 && ready ? "tabpanel" : undefined}
          id={`${base}-panel-${index}`}
          aria-labelledby={tabs.length > 1 && ready ? `${base}-tab-${index}` : undefined}
          hidden={ready && index !== tab}
          className="flex flex-col gap-2.5"
        >
          {!ready && tabs.length > 1 ? <p className="pt-2.5 text-center text-small text-grey">{item.label}</p> : null}
          {item.items.map((faq, itemIndex) => {
            const key = `${index}-${itemIndex}`;
            const expanded = !ready || open === key;
            const answerId = `${base}-answer-${key}`;
            return (
              <div key={faq.question} className={cn("rounded-lg", expanded ? "bg-white" : "bg-tile")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpen(expanded ? null : key)}
                    className="flex w-full items-center justify-between gap-5 rounded-lg p-6.25 text-left text-lead"
                  >
                    {faq.question}
                    <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center rounded-full bg-cream">
                      <span className="absolute h-0.5 w-2.5 rounded-full bg-ink" />
                      <span
                        className={cn(
                          "absolute h-2.5 w-0.5 rounded-full bg-ink transition-[transform,opacity] duration-(--dur-reveal) ease-snap",
                          expanded && "rotate-90 opacity-0",
                        )}
                      />
                    </span>
                  </button>
                </h3>
                <div id={answerId} role="region" aria-label={faq.question} hidden={!expanded} className="px-6.25 pb-6.25">
                  {expanded ? (
                    <motion.div
                      initial={ready && !reduce ? { opacity: 0, y: 8 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="max-w-125 text-body"
                    >
                      {faq.answer}
                    </motion.div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
