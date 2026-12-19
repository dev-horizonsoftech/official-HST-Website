import { legalPage } from "@/content/legal";
import type { LegalDocument } from "@/content/types";
import { confirmed, isReviewMode, isShown } from "@/lib/content";
import { Prose, proseSections, RowList } from "@/components/home/night";

/**
 * Privacy and Terms body, v3 (HS-090; pages.md section 2): the document in Prose, the "Last
 * updated" line at the top of its body once the date is confirmed. While counsel has not
 * approved the document, production shows only the pending note and its link (a day RowList);
 * review mode shows the draft so the layout can be reviewed (unconfirmed segments still drop out).
 */
export function LegalProse({ document }: { document: LegalDocument }) {
  if (!isShown(document) && !isReviewMode()) {
    const { pending } = legalPage;
    return (
      <RowList
        head={{ id: "pending-title", label: pending.label, title: pending.heading, blurb: pending.body }}
        rows={[{ title: pending.link.label, href: pending.link.href }]}
      />
    );
  }

  const lastUpdated = confirmed(document.lastUpdated);
  return (
    <Prose
      label={legalPage.tocLabel}
      sections={proseSections(document.sections)}
      updated={lastUpdated ? `${legalPage.lastUpdatedLabel} ${lastUpdated}` : undefined}
    />
  );
}
