import { legalPage, privacy } from "@/content/legal";
import { confirmed, isShown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { HorizonRule, LegalBody, PageHeader } from "@/components/sections";

/** Kept out of search until counsel approves the draft (legal.ts confirm note). */
export const metadata = buildMetadata(privacy.meta, { noIndex: !isShown(privacy) });

export default function PrivacyPage() {
  const lastUpdated = confirmed(privacy.lastUpdated);

  return (
    <>
      <PageHeader
        eyebrow={privacy.eyebrow}
        title={privacy.h1}
        meta={lastUpdated ? `${legalPage.lastUpdatedLabel} ${lastUpdated}` : undefined}
        field={false}
      />
      <HorizonRule />
      <LegalBody document={privacy} tocLabel={legalPage.tocLabel} pending={legalPage.pending} />
    </>
  );
}
