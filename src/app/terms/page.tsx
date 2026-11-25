import { legalPage, terms } from "@/content/legal";
import { confirmed, isShown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { HorizonRule, LegalBody, PageHeader } from "@/components/sections";

/** Kept out of search until counsel approves the draft (legal.ts confirm note). */
export const metadata = buildMetadata(terms.meta, { noIndex: !isShown(terms) });

export default function TermsPage() {
  const lastUpdated = confirmed(terms.lastUpdated);

  return (
    <>
      <PageHeader
        eyebrow={terms.eyebrow}
        title={terms.h1}
        meta={lastUpdated ? `${legalPage.lastUpdatedLabel} ${lastUpdated}` : undefined}
        field={false}
      />
      <HorizonRule />
      <LegalBody document={terms} tocLabel={legalPage.tocLabel} pending={legalPage.pending} />
    </>
  );
}
