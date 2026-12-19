import { privacy } from "@/content/legal";
import { isShown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { NightBlocks, PageHero } from "@/components/home/night";
import { LegalProse } from "@/components/legal/LegalProse";

/** Kept out of search until counsel approves the draft (legal.ts confirm note). */
export const metadata = buildMetadata(privacy.meta, { noIndex: !isShown(privacy) });

/** /privacy, v3 (HS-090; pages.md section 2): night hero, then the document in Prose. The legal text is unchanged. */
export default function PrivacyPage() {
  return (
    <NightBlocks>
      <PageHero id="privacy-title" label={privacy.eyebrow} title={privacy.h1} />
      <LegalProse document={privacy} />
    </NightBlocks>
  );
}
