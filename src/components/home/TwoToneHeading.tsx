import type { CSSProperties, ReactNode } from "react";
import type { TwoTone } from "@/content/home";
import { cn } from "@/lib/utils";

type WordVars = CSSProperties & Record<`--${string}`, number>;

type TwoToneHeadingProps = {
  as?: "h2" | "h3" | "p";
  text: TwoTone;
  id?: string;
  className?: string;
  /** Class for the second tone (default the grey #616161). */
  restClassName?: string;
  /** Per-word reveal on enter (reference 3.1). Off for headings inside scroll scenes. */
  reveal?: boolean;
};

/**
 * Reference A's two-tone heading: the first part in ink, the rest in grey, same
 * size and weight. The real string sits in an sr-only span and the split words
 * are aria-hidden, so it is announced once. Words are visible without JS; the
 * site's RevealObserver plays the word reveal when `reveal` is on.
 */
export function TwoToneHeading({ as: Tag = "h2", text, id, className, restClassName = "text-grey", reveal = true }: TwoToneHeadingProps) {
  let index = 0;
  const words = (part: string): ReactNode[] =>
    part
      .split(/\s+/)
      .filter(Boolean)
      .flatMap((word, i) => {
        const n = index++;
        const span = (
          <span key={n} data-word={reveal ? "" : undefined} className="inline-block" style={{ "--w": n } as WordVars}>
            {word}
          </span>
        );
        return i === 0 ? [span] : [" ", span];
      });

  const full = text.rest ? `${text.lead} ${text.rest}` : text.lead;
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{full}</span>
      <span aria-hidden="true" data-reveal={reveal ? "words" : undefined}>
        {words(text.lead)}
        {text.rest ? (
          <>
            {" "}
            <span className={cn(restClassName)}>{words(text.rest)}</span>
          </>
        ) : null}
      </span>
    </Tag>
  );
}
