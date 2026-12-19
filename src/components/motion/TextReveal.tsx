import type { CSSProperties, ReactNode } from "react";
import { Highlight } from "@/components/sections/Highlight";

type TextRevealProps = {
  /** "h2" for section headings; "p" only for a statement-style caption. */
  as?: "h2" | "p";
  /** The full string (at most 90 characters). */
  text: string;
  id?: string;
  className?: string;
  /** A substring of `text` (at most 4 words) to mark with Highlight (trigger "reveal"). */
  highlight?: string;
};

type WordVars = CSSProperties & Record<`--${string}`, number>;

/**
 * Word reveal on enter (motion.md 3.5). Server component: the real string is in
 * an sr-only span, the split words are aria-hidden, so the heading is announced
 * once. Words are visible without JS; RevealObserver drives the reveal.
 * Section h2 only, at most four per page. Never the h1.
 */
export function TextReveal({ as: Tag = "h2", text, id, className, highlight }: TextRevealProps) {
  const { before, marked, after } = splitHighlight(text, highlight);
  let index = 0;
  const words = (part: string): ReactNode[] =>
    part
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => {
        const i = index++;
        return (
          <span key={i} data-word="" style={{ "--w": i } as WordVars}>
            {word}
          </span>
        );
      });

  const withSpaces = (nodes: ReactNode[]): ReactNode[] =>
    nodes.flatMap((node, i) => (i === 0 ? [node] : [" ", node]));

  const beforeWords = withSpaces(words(before));
  const markedWords = marked ? withSpaces(words(marked)) : [];
  const afterWords = withSpaces(words(after));
  const gapBefore = beforeWords.length > 0 && /\s$/.test(before) ? " " : null;
  const gapAfter = afterWords.length > 0 && /^\s/.test(after) ? " " : null;

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-reveal="words">
        {beforeWords}
        {marked ? (
          <>
            {gapBefore}
            <Highlight trigger="reveal">{markedWords}</Highlight>
            {gapAfter}
          </>
        ) : null}
        {afterWords}
      </span>
    </Tag>
  );
}

function splitHighlight(text: string, highlight?: string): { before: string; marked: string; after: string } {
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) return { before: text, marked: "", after: "" };
  return {
    before: text.slice(0, at),
    marked: highlight.trim(),
    after: text.slice(at + highlight.length),
  };
}

