"use client";

import { useState } from "react";
import { FileText, Flag, ListChecks, Search, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type ProcessStep = { title: string; body: string };

const icons: readonly LucideIcon[] = [FileText, Search, ListChecks, Flag];

/**
 * Reference A's process accordion (measured live): a cream tray (radius 40,
 * padding 10, gap 10) of four 400px-tall panels; the open one is 635 wide and
 * dark (#242424 fill fades in), the others 212 wide showing only their number.
 * The reference opens on hover only; ours opens on hover, click and keyboard focus,
 * each header is a real button with aria-expanded, and the width change is a Motion
 * layout (transform) animation of about 800ms. Below 1024px, and without scripting,
 * the panels stack with every step's text visible.
 */
export function ProcessAccordion({ id, label, steps }: { id: string; label: string; steps: readonly ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.8, bounce: 0 };

  return (
    <div className="flex flex-col gap-2.5 rounded-panel bg-cream p-2.5 lg:h-105 lg:flex-row [@media(scripting:none)]:flex-col [@media(scripting:none)]:h-auto">
      {steps.map((step, index) => {
        const open = index === active;
        const Icon = icons[index % icons.length] ?? FileText;
        const number = String(index + 1).padStart(2, "0");
        const panelId = `${id}-panel-${index}`;
        return (
          <motion.div
            key={step.title}
            layout={reduce ? false : "size"}
            transition={transition}
            data-open={open ? "" : undefined}
            onMouseEnter={() => setActive(index)}
            className={cn(
              "group/step relative isolate overflow-clip rounded-lg bg-tile text-ink",
              "lg:h-full [@media(scripting:none)]:h-auto",
              open ? "lg:w-158.75 lg:shrink-0" : "lg:min-w-0 lg:flex-1",
              "[@media(scripting:none)]:w-auto",
            )}
          >
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 -z-10 hidden bg-ink lg:block [@media(scripting:none)]:hidden"
            />
            <h3 className="contents">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg p-7.5 text-left text-lead md:p-12.5",
                  open ? "lg:text-tile" : "lg:justify-center lg:px-0",
                  "[@media(scripting:none)]:justify-start [@media(scripting:none)]:text-ink",
                )}
              >
                <span className={cn(!open && "lg:sr-only", "[@media(scripting:none)]:not-sr-only")}>{label}</span>
                <span className={cn(open ? "lg:text-on-dark-soft" : "lg:text-ink", "text-grey")}>{number}</span>
                <span className="sr-only">{step.title}</span>
                {open ? (
                  <span aria-hidden="true" className="ml-auto hidden gap-1.5 lg:flex">
                    {steps.map((other, dot) => (
                      <span key={other.title} className={cn("size-1.5 rounded-full", dot <= index ? "bg-green" : "bg-tile/40")} />
                    ))}
                  </span>
                ) : null}
              </button>
            </h3>
            <motion.div
              id={panelId}
              layout={reduce ? false : "position"}
              transition={transition}
              className={cn(
                "px-7.5 pb-7.5 md:px-12.5 md:pb-12.5 lg:absolute lg:bottom-12.5 lg:left-12.5 lg:w-125.5 lg:p-0",
                open ? "lg:opacity-100" : "lg:pointer-events-none lg:opacity-0",
                "transition-opacity duration-(--dur-reveal) ease-out",
                "[@media(scripting:none)]:static [@media(scripting:none)]:w-auto [@media(scripting:none)]:px-12.5 [@media(scripting:none)]:pb-12.5 [@media(scripting:none)]:opacity-100",
              )}
            >
              <p aria-hidden="true" className={cn("flex items-center gap-2.5 text-h4", open && "lg:text-tile")}>
                <Icon className="size-5.75" strokeWidth={1.5} />
                {step.title}
              </p>
              <p className={cn("mt-3.75 max-w-100 text-body text-grey", open && "lg:text-on-dark-soft")}>{step.body}</p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
