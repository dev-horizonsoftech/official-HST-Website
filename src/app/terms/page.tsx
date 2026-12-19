import { terms } from "@/content/legal";
import { isShown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { NightBlocks, PageHero } from "@/components/home/night";
import { LegalProse } from "@/components/legal/LegalProse";

/** Kept out of search until counsel approves the draft (legal.ts confirm note). */
export const metadata = buildMetadata(terms.meta, { noIndex: !isShown(terms) });

/** /terms, v3 (HS-090; pages.md section 2): night hero, then the document in Prose. The legal text is unchanged. */
export default function TermsPage() {
  return (
    <NightBlocks>
      <PageHero id="terms-title" label={terms.eyebrow} title={terms.h1} />
      <LegalProse document={terms} />
    </NightBlocks>
  );
}
