"use client";

import {
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import type { FaqTab } from "../FaqTabs";

/** Without JS every tab panel and every answer shows, so the whole FAQ is readable. */
const NO_SCRIPT_FAQ =
  "[data-faq-panel][hidden]{display:block!important}[data-faq-answer]{grid-template-rows:1fr!important;opacity:1!important}";

const noop = () => () => {};

/**
 * Block E's right half (body-spec.md E): a bar of segments at least 180 wide, 45 high (active filled
 * on-day with a day label), then the accordion. Closed rows 85 high under a 1px line; the
 * control is a 20px circle with a 10px plus that grows to 28px with the plus turned 45 degrees
 * when open. One row open at a time, the first open on load and on every tab change. Opening
 * and closing take 0.3 s, easing out with no overshoot (row height, plus the answer's opacity).
 * Tabs follow the ARIA tabs pattern (arrows, Home, End); rows are buttons with aria-expanded.
 */
export function FaqAccordion({
  tabs,
  label,
}: {
  tabs: FaqTab[];
  label: string;
}) {
  const base = useId();
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<string | null>(
    tabs[0]?.items[0] ? "0-0" : null,
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  /** False in the server HTML and while hydrating: closed answers are not inert until JS runs. */
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const hasTabs = tabs.length > 1;

  function select(index: number) {
    setTab(index);
    setOpen(tabs[index]?.items[0] ? `${index}-0` : null);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <noscript>
        <style>{NO_SCRIPT_FAQ}</style>
      </noscript>
      {hasTabs ? (
        <div role="tablist" aria-label={label} className="flex flex-wrap">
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
                  // Phone: equal shares that may shrink and wrap their label; md+: at least 180 and as wide as
                  // the label, the bar wrapping onto a second row rather than overflowing (HS-087 fixes).
                  "min-h-[45px] min-w-0 flex-1 px-4 text-[0.9375rem]/[1.3125rem] font-light transition-[background-color,color] duration-200 ease-linear focus-visible:outline-offset-2 md:min-w-[180px] md:flex-none md:whitespace-nowrap",
                  selected
                    ? "bg-on-day text-day"
                    : "text-on-day hover:bg-day-hairline",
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
          data-faq-panel=""
          role={hasTabs ? "tabpanel" : undefined}
          id={`${base}-panel-${index}`}
          aria-labelledby={hasTabs ? `${base}-tab-${index}` : undefined}
          hidden={index !== tab}
        >
          {item.items.map((faq, itemIndex) => {
            const key = `${index}-${itemIndex}`;
            const expanded = open === key;
            const answerId = `${base}-answer-${key}`;
            return (
              <div key={faq.question} className="border-b border-day-hairline">
                <h3 className="font-sans text-base/6 font-normal tracking-normal">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpen(expanded ? null : key)}
                    className="flex min-h-[84px] w-full items-center justify-between gap-6 py-5 text-left focus-visible:-outline-offset-2 md:pl-[30px]"
                  >
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="relative grid size-7 shrink-0 place-items-center md:mr-9"
                    >
                      <span
                        className={cn(
                          "absolute inset-1 rounded-full ring-1 ring-on-day ring-inset transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          expanded ? "scale-[1.4]" : "scale-100",
                        )}
                      />
                      <span
                        className={cn(
                          "relative size-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          expanded && "rotate-45",
                        )}
                      >
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-on-day" />
                        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-on-day" />
                      </span>
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  data-faq-answer=""
                  role="region"
                  aria-label={faq.question}
                  inert={ready && !expanded}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    expanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-[580px] pb-6 text-[0.9375rem]/[1.3125rem] font-light text-on-day/90 md:pl-[30px] [&_a]:underline [&_a]:underline-offset-4">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
