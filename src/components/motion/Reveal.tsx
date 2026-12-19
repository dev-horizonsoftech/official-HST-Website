import { Children, type CSSProperties, type ReactNode } from "react";

type RevealTag = "div" | "ul" | "ol";

type RevealProps = {
  children: ReactNode;
  /** Wrapper element. With `stagger`, "ul"/"ol" wrap each child in an <li>. */
  as?: RevealTag;
  /** Seconds. */
  delay?: number;
  /**
   * Reveal each child in turn (80ms apart, capped at item 6). Pass plain content
   * as children: Reveal provides the <li> (for ul/ol) or <div> per child.
   */
  stagger?: boolean;
  className?: string;
  /** Class for each per-child wrapper when `stagger` is on. */
  itemClassName?: string;
};

type MotionVars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Enter reveal (motion.md section 2). A server component: the HTML is the final,
 * visible state. RevealObserver (in the root layout) marks what is already on
 * screen, then CSS hides only the rest until it scrolls in. With JS off, under
 * reduced motion, or without `@media (scripting)`, nothing is ever hidden.
 * Never use it in a hero, page header, form, job surface or sticky aside, and
 * never nest a stagger group inside another.
 */
export function Reveal({ children, as = "div", delay = 0, stagger = false, className, itemClassName }: RevealProps) {
  const Tag = as;
  const style: MotionVars | undefined = delay ? { "--d": Math.round(delay * 1000) } : undefined;

  if (!stagger) {
    return (
      <Tag data-reveal="up" className={className} style={style}>
        {children}
      </Tag>
    );
  }

  const ItemTag = as === "div" ? "div" : "li";
  return (
    <Tag data-reveal="group" className={className} style={style}>
      {Children.toArray(children).map((child, index) => (
        <ItemTag key={index} data-reveal-item="" className={itemClassName} style={{ "--i": index } as MotionVars}>
          {child}
        </ItemTag>
      ))}
    </Tag>
  );
}
