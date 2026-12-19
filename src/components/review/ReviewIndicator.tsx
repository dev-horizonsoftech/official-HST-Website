import { isReviewMode } from "@/lib/content";

/** Review-only chrome (never in a production build), so its one line lives here rather than in src/content. */
const LABEL = "Review mode: includes unconfirmed and sample content";

/**
 * The one page-level marker of local review mode (src/lib/content.ts): a small
 * fixed pill, bottom left, on every page while HS_REVIEW is 1 or "tags" in
 * development. Renders nothing otherwise, including every production build.
 * Mount once from the root layout: `<ReviewIndicator />`.
 */
export function ReviewIndicator() {
  if (!isReviewMode()) return null;
  return (
    <p
      role="note"
      data-review-indicator=""
      className="pointer-events-none fixed bottom-4 left-4 z-50 rounded-full bg-ink px-4 py-2 text-small text-white shadow-float"
    >
      {LABEL}
    </p>
  );
}
