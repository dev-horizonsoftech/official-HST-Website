import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "./Eyebrow";

type StatementPinProps = {
  /** id of the h2. */
  id: string;
  /** The sentence: at most 18 words, 110 characters. */
  text: string;
  /** Up to 4 consecutive words of `text` to mark (the page's one Highlight). */
  highlight?: string;
  eyebrow?: string;
  /** At most 80 characters, under the statement. */
  caption?: string;
  /**
   * "ink" renders the track inside a framed ink panel (it is the page's DarkBand).
   * "sky" pins a full-height framed panel on the Low-sun artwork, words white (skin-delta section 5).
   */
  surface?: "paper" | "ink" | "sky";
  className?: string;
};

type WordVars = CSSProperties & Record<`--${string}`, number>;

/**
 * Pinned statement (components.md F1, motion.md 3.7): the stage pins inside a
 * tall track and each word lights 0.2 to 1 as you scroll. Pure CSS
 * (globals.css section 7). Without scroll timelines, under reduced motion and
 * without JS it is a normal, fully lit section. The h2 is announced once: the
 * real string is sr-only, the split words are aria-hidden.
 */
export function StatementPin({ id, text, highlight, eyebrow, caption, surface = "paper", className }: StatementPinProps) {
  const words = text.split(/\s+/).filter(Boolean);
  const marked = markedRange(words, highlight);
  const n = words.length;

  const wordSpan = (word: string, i: number) => (
    <span key={i} data-word="" data-statement-word="" style={{ "--i": i, "--n": n } as WordVars}>
      {word}
    </span>
  );

  const spans = words.flatMap((word, i) => {
    if (marked && i > marked.start && i <= marked.end) return [];
    if (marked && i === marked.start) {
      const group = words.slice(marked.start, marked.end + 1);
      const mark = (
        <mark key={`mark-${i}`} data-mark="reveal" className="bg-transparent">
          {group.flatMap((w, j) => (j === 0 ? [wordSpan(w, i + j)] : [" ", wordSpan(w, i + j)]))}
        </mark>
      );
      return i === 0 ? [mark] : [" ", mark];
    }
    return i === 0 ? [wordSpan(word, i)] : [" ", wordSpan(word, i)];
  });

  const content = (
    <Container>
      <div className="text-center">
        {eyebrow ? <Eyebrow className="mb-6 justify-center">{eyebrow}</Eyebrow> : null}
        <h2 id={id} className="mx-auto max-w-[24ch] text-statement">
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">{spans}</span>
        </h2>
        {caption ? <p className="mt-8 meta">{caption}</p> : null}
      </div>
    </Container>
  );

  return (
    <section aria-labelledby={id} className={cn("pb-section", className)}>
      <div data-statement-track="" className={cn(surface === "ink" && "panel-frame surface-ink")}>
        <div data-statement-stage="" className={cn("grid place-items-center", surface !== "sky" && "py-section")}>
          {surface === "sky" ? (
            <div
              data-dim="static"
              className="surface-sky art-horizon panel-frame grid min-h-[calc(100svh-2*var(--spacing-frame))] w-[calc(100%-2*var(--spacing-frame))] place-items-center py-section"
            >
              <div data-hero-dim="" aria-hidden="true" />
              {content}
            </div>
          ) : (
            content
          )}
        </div>
      </div>
    </section>
  );
}

/** Word indexes covered by `highlight`, when it matches consecutive words of the sentence. */
function markedRange(words: string[], highlight?: string): { start: number; end: number } | undefined {
  if (!highlight) return undefined;
  const target = highlight.split(/\s+/).filter(Boolean);
  for (let start = 0; start + target.length <= words.length; start++) {
    if (target.every((word, j) => words[start + j] === word)) return { start, end: start + target.length - 1 };
  }
  return undefined;
}
