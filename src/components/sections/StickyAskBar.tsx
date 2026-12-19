"use client";

import { useEffect, useState } from "react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react";
import type { Link } from "@/content/types";
import { duration, ease } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/button";

type StickyAskBarProps = {
  prompt: string;
  action: Link;
};

const HIDE_SELECTOR = "[data-ask-hide], #apply, footer";

/**
 * The mobile StickyAsk bar (components.md E7, motion.md 3.12). One
 * IntersectionObserver watches the page's sentinel and its hide targets. While
 * hidden the bar is `inert`, so it never takes focus. `data-visible` drives the
 * `scroll-padding-bottom` rule in globals.css that keeps focused fields clear of it.
 */
export function StickyAskBar({ prompt, action }: StickyAskBarProps) {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const sentinel = document.querySelector("[data-ask-sentinel]");
    const hiders = Array.from(document.querySelectorAll(HIDE_SELECTOR));
    if (!sentinel) return;

    let pastSentinel = false;
    const hiding = new Set<Element>();

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === sentinel) {
          pastSentinel = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        } else if (entry.isIntersecting) {
          hiding.add(entry.target);
        } else {
          hiding.delete(entry.target);
        }
      }
      setVisible(pastSentinel && hiding.size === 0);
    });

    observer.observe(sentinel);
    hiders.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const shown = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
  const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" };
  const transition = reduceMotion
    ? { duration: duration.instant }
    : visible
      ? { duration: duration.base, ease: ease.snap }
      : { duration: duration.fast, ease: ease.in };

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        role="region"
        aria-label={prompt}
        data-ask-bar=""
        data-visible={visible}
        inert={!visible}
        initial={hidden}
        animate={visible ? shown : hidden}
        transition={transition}
        className="fixed inset-x-2 bottom-[calc(0.5rem+env(safe-area-inset-bottom))] z-40 flex h-16 items-center justify-between gap-3 rounded-full border border-border bg-surface pr-2 pl-5 text-ink shadow-float lg:hidden"
      >
        <p className="text-small font-semibold">{prompt}</p>
        <ButtonLink href={action.href} variant="accent" size="sm">
          {action.label}
        </ButtonLink>
      </m.div>
    </LazyMotion>
  );
}
