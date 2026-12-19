import type { ReactNode } from "react";
import type { Fact, Gated } from "@/content/types";
import { isReviewTagging, reveal, revealFact } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";

/** Label of the review-mode tag. Review-only chrome, never in a production build. */
const TAG_LABEL = "Unconfirmed";

/**
 * The one review-mode tag (src/lib/content.ts, "Review mode"): marks content
 * that renders only because HS_REVIEW=1 is set in development. A production
 * build never reaches this, because the review-aware helpers never return
 * unconfirmed content there.
 */
export function UnconfirmedTag({ className }: { className?: string }) {
  // HS_REVIEW=1 reveals without tags (the ReviewIndicator says so once per page); HS_REVIEW=tags adds them.
  if (!isReviewTagging()) return null;
  return (
    <Badge variant="error" data-unconfirmed="" className={cn("align-middle", className)}>
      {TAG_LABEL}
    </Badge>
  );
}

/**
 * Renders a gated block: its children when confirmed, nothing when not, and,
 * in review mode, the children under an "Unconfirmed" tag. Use for every
 * gated section or item a page renders itself.
 */
export function Gate({
  block,
  section = false,
  children,
}: {
  block: Gated | undefined | null;
  /** The block is a page Section: the tag sits in a page Container above it. */
  section?: boolean;
  children?: ReactNode;
}) {
  const state = reveal(block);
  if (state === null) return null;
  if (state === "confirmed" || !isReviewTagging()) return <>{children}</>;
  return (
    <div data-unconfirmed-block="">
      {section ? (
        <Container className="pb-3">
          <UnconfirmedTag />
        </Container>
      ) : (
        <div className="pb-2">
          <UnconfirmedTag />
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * Renders a fact's value through `children`, with the tag after it in review
 * mode; nothing when the fact is unconfirmed outside review mode or null.
 */
export function FactValue<T>({
  fact,
  children,
}: {
  fact: Fact<T> | T | undefined;
  /** How to render the value (default: as text). */
  children?: (value: NonNullable<T>) => ReactNode;
}) {
  const result = revealFact(fact);
  if (!result) return null;
  return (
    <>
      {children ? children(result.value) : String(result.value)}
      {result.unconfirmed ? (
        <>
          {" "}
          <UnconfirmedTag />
        </>
      ) : null}
    </>
  );
}

/** Items of a list that may be gated one by one: plain strings, or facts with a confirm note. */
export type RevealListItem = string | Fact<string>;

/** The items a RevealList would render (use it to hide a section with no visible item). */
export function revealedItems(items: readonly RevealListItem[]): { text: string; unconfirmed: boolean }[] {
  return items.flatMap((item) => {
    const result = revealFact<string>(item);
    return result ? [{ text: result.value, unconfirmed: result.unconfirmed }] : [];
  });
}

/**
 * A plain list whose items are gated one by one; the review tag follows an
 * item shown only in review mode. Unstyled: style it through its parent
 * (Prose, or `className`). Renders nothing when no item is visible.
 */
export function RevealList({
  items,
  ordered = false,
  className,
}: {
  items: readonly RevealListItem[];
  ordered?: boolean;
  className?: string;
}) {
  const visible = revealedItems(items);
  if (visible.length === 0) return null;
  const List = ordered ? "ol" : "ul";
  return (
    <List className={className}>
      {visible.map((item) => (
        <li key={item.text}>
          {item.text}
          {item.unconfirmed ? (
            <>
              {" "}
              <UnconfirmedTag />
            </>
          ) : null}
        </li>
      ))}
    </List>
  );
}
