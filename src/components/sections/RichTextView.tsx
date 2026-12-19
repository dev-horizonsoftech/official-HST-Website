import { Fragment } from "react";
import type { RichText } from "@/content/types";
import { reviewParts } from "@/lib/content";
import { Highlight } from "./Highlight";
import { UnconfirmedTag } from "./Unconfirmed";

/**
 * Renders RichText with unconfirmed facts dropped and the page's one
 * `{ highlight }` segment as a Highlight. In review mode an unconfirmed fact
 * renders (with an "Unconfirmed" tag after it under HS_REVIEW=tags). Use `resolveText` where only a
 * plain string is allowed (attributes, metadata).
 */
export function RichTextView({ text, trigger = "reveal" }: { text: RichText | undefined; trigger?: "load" | "reveal" }) {
  return (
    <>
      {reviewParts(text).map((part, index) =>
        part.kind === "highlight" ? (
          <Highlight key={index} trigger={trigger}>
            {part.text}
          </Highlight>
        ) : part.unconfirmed ? (
          <Fragment key={index}>
            {part.text}
            <UnconfirmedTag className="mx-1" />
          </Fragment>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}
