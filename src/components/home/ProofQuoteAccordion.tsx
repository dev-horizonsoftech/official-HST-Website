"use client";

import { useState, type CSSProperties } from "react";
import type { SampleQuote } from "@/content/homeSample";
import { cn } from "@/lib/utils";
import { ProofDots, ProofInitial } from "./ProofIcons";
import styles from "./ProofMotion.module.css";

type Props = {
  items: readonly SampleQuote[];
  label: string;
  /** "Expand quote {n}" */
  expandLabel: string;
};

type ColVars = CSSProperties & { "--cols": string };

/**
 * Reference A's three-card testimonial accordion (kora-motion-and-flow.md row 5):
 * cream frame, the active card 645 wide with a 20px quote, the others 318 wide at
 * 65% with a 15px quote. Hovering a card (mouse) or pressing its control makes it
 * active; it stays active after the pointer leaves, as in the reference. All quotes
 * are readable in every state, so this changes emphasis, not visibility. Without
 * JavaScript the first card is active. Below md the cards stack, all at full emphasis.
 */
export function ProofQuoteAccordion({ items, label, expandLabel }: Props) {
  const [active, setActive] = useState(0);
  const cols = items.map((_, i) => (i === active ? "2.03fr" : "1fr")).join(" ");

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-col gap-2.5 rounded-panel bg-cream p-2.5 md:grid", styles.accordion)}
      style={{ "--cols": cols } as ColVars}
    >
      {items.map((item, i) => {
        const on = i === active;
        return (
          <figure
            key={i}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(i);
            }}
            className={cn(
              "relative flex min-h-80 min-w-0 flex-col justify-between overflow-clip rounded-lg bg-tile md:min-h-88",
              styles.fade,
              !on && "md:opacity-65",
            )}
          >
            <button
              type="button"
              aria-expanded={on}
              aria-label={expandLabel.replace("{n}", String(i + 1))}
              onClick={() => setActive(i)}
              className="absolute top-3.75 right-3.75 z-10 hidden size-5 items-center justify-center rounded-full bg-cream md:flex"
            >
              <span aria-hidden="true" className="relative block size-3">
                <span className="absolute top-1.25 left-0 h-0.5 w-3 rounded-md bg-ink" />
                <span className={cn("absolute top-0 left-1.25 h-3 w-0.5 rounded-md bg-ink", styles.fade, on && "opacity-0")} />
              </span>
            </button>

            <div className="flex flex-col gap-5 p-7.5">
              <ProofDots />
              <blockquote className="relative">
                {/* 20px copy: in flow when active; the 15px copy is the visual twin for collapsed cards. */}
                <p
                  className={cn(
                    "text-h4 text-ink",
                    styles.fade,
                    !on && "md:absolute md:top-0 md:left-0 md:w-146.25 md:opacity-0",
                  )}
                >
                  {item.quote}
                </p>
                <p
                  aria-hidden="true"
                  className={cn(
                    "hidden text-body text-ink md:block",
                    styles.fade,
                    on && "md:absolute md:top-0 md:left-0 md:w-73.25 md:opacity-0",
                  )}
                >
                  {item.quote}
                </p>
              </blockquote>
            </div>

            <figcaption className="flex items-center gap-3.75 p-7.5">
              <ProofInitial name={item.name} />
              <span className="flex flex-col gap-0.75">
                <span className="text-body text-ink">{item.name}</span>
                <span className="text-small text-grey">{item.role}</span>
              </span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
