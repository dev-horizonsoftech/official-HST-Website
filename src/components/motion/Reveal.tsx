"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ease, reveal, staggerDelay } from "@/lib/motion";

type RevealTag = "div" | "ul" | "ol";

type RevealProps = {
  children: ReactNode;
  /** Wrapper element. With `stagger`, "ul"/"ol" wrap each child in an <li>. */
  as?: RevealTag;
  /** Seconds. */
  delay?: number;
  /**
   * Reveal each child in turn (60ms apart, capped at 6). Pass plain content
   * as children: Reveal provides the <li> (for ul/ol) or <div> per child.
   */
  stagger?: boolean;
  className?: string;
  /** Class for each per-child wrapper when `stagger` is on. */
  itemClassName?: string;
};

const hidden = { opacity: 0, y: reveal.y };
const shown = { opacity: 1, y: 0 };

function itemVariants(delay: number): Variants {
  return {
    hidden,
    shown: { ...shown, transition: { duration: reveal.duration, ease: ease.out, delay } },
  };
}

/**
 * Scroll reveal for below-the-fold content only (never the hero: LCP rule).
 * Opacity and transform only. With reduced motion it renders the final state
 * with no initial offset.
 */
export function Reveal({ children, as = "div", delay = 0, stagger = false, className, itemClassName }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const viewport = { once: true, amount: reveal.viewportAmount };

  if (reduceMotion) {
    const Tag = as;
    const ItemTag = as === "div" ? "div" : "li";
    if (!stagger) return <Tag className={className}>{children}</Tag>;
    return (
      <Tag className={className}>
        {Children.toArray(children).map((child, index) => (
          <ItemTag key={index} className={itemClassName}>
            {child}
          </ItemTag>
        ))}
      </Tag>
    );
  }

  if (!stagger) {
    const MotionTag = motion[as];
    return (
      <MotionTag
        className={className}
        variants={itemVariants(delay)}
        initial="hidden"
        whileInView="shown"
        viewport={viewport}
      >
        {children}
      </MotionTag>
    );
  }

  const MotionContainer = motion[as];
  const MotionItem = as === "div" ? motion.div : motion.li;
  return (
    <MotionContainer className={className} initial="hidden" whileInView="shown" viewport={viewport}>
      {Children.toArray(children).map((child, index) => (
        <MotionItem key={index} className={itemClassName} variants={itemVariants(staggerDelay(index, delay))}>
          {child}
        </MotionItem>
      ))}
    </MotionContainer>
  );
}
