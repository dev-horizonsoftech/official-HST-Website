import { accessibilityPage } from "@/content/accessibility";
import { confirmed, resolveText } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { NightBlocks, PageHero, Prose, type ProseSection, RowList } from "@/components/home/night";

export const metadata = buildMetadata(accessibilityPage.meta);

/**
 * /accessibility, v3 (HS-090; pages.md section 2): night hero, the statement in Prose ("Last
 * reviewed" at the top once dated), then how to report a barrier as a RowList. The review date,
 * the review result and the contact wait for confirmation (strict gate); until then the contact
 * form is the reporting route. Wording unchanged.
 */
export default function AccessibilityPage() {
  const { report } = accessibilityPage;
  const lastReviewed = confirmed(accessibilityPage.lastReviewed);
  const sections: ProseSection[] = accessibilityPage.sections
    .map((section) => ({ id: section.id, heading: section.heading, text: resolveText(section.body) }))
    .filter((section) => section.text.length > 0)
    .map(({ id, heading, text }) => ({ id, heading, blocks: [{ kind: "paragraph", text }] }));
  const contact = resolveText([report.contact]);

  return (
    <NightBlocks>
      <PageHero id="accessibility-title" label={accessibilityPage.eyebrow} title={accessibilityPage.h1} />
      <Prose
        label={accessibilityPage.proseLabel}
        sections={sections}
        updated={lastReviewed ? `${accessibilityPage.lastReviewedLabel} ${lastReviewed}` : undefined}
      />
      <RowList
        head={{ id: report.id, label: report.label, title: report.heading, blurb: report.body }}
        tone="night"
        rows={[contact ? { title: contact } : { title: report.fallbackLink.label, href: report.fallbackLink.href }]}
      />
    </NightBlocks>
  );
}
