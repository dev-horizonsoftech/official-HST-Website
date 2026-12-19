"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * The sticky block above reference A's stacked service cards (kora-motion-and-flow.md
 * 3.6): sticky at 130px; as the first card rises over it (from its top at 52% down
 * the viewport until 48% of a viewport past the top) it fades out and scales 1 to
 * 0.9, scroll-linked. `listId` names the card list that follows. Reduced motion:
 * static.
 */
export function StackLead({ listId, children }: { listId: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const start = useMotionValue(0);
  const end = useMotionValue(1);

  useLayoutEffect(() => {
    const measure = () => {
      const list = document.getElementById(listId);
      if (!list) return;
      const top = list.getBoundingClientRect().top + window.scrollY;
      const h = window.innerHeight;
      start.set(top - 0.518 * h);
      end.set(top + 0.482 * h);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [listId, start, end]);

  const progress = useTransform([scrollY, start, end], ([y, a, b]: number[]) => Math.min(1, Math.max(0, (y - a) / (b - a))));
  const opacity = useTransform(progress, (v) => 1 - v);
  const scale = useTransform(progress, (v) => 1 - 0.1 * v);

  return (
    <div className="z-0 bg-page lg:sticky lg:top-32.5">
      <motion.div className="origin-top-left" style={reduce ? undefined : { opacity, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
