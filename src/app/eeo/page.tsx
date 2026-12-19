import { eeoPage } from "@/content/eeo";
import { confirmed, resolveText } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { NightBlocks, PageHero, Prose, type ProseSection, RowList } from "@/components/home/night";

export const metadata = buildMetadata(eeoPage.meta);

/**
 * /eeo, v3 (HS-090; pages.md section 2): night hero, the commitment in Prose once counsel
 * approves it (C5; strict gate, so absent until then), then the accommodation route and the
 * federal notice as RowLists, since Prose carries no links. E-Verify is absent (A6). Wording
 * unchanged.
 */
export default function EeoPage() {
  const { commitment, accommodation, notices } = eeoPage;
  const lastUpdated = confirmed(eeoPage.lastUpdated);
  const paragraphs = commitment.paragraphs.map((paragraph) => resolveText(paragraph)).filter(Boolean);
  const sections: ProseSection[] =
    paragraphs.length > 0
      ? [{ id: commitment.id, heading: commitment.heading, blocks: paragraphs.map((text) => ({ kind: "paragraph", text })) }]
      : [];
  const contact = resolveText([accommodation.contact]);
  const accommodationBody = resolveText(accommodation.body);

  return (
    <NightBlocks>
      <PageHero id="eeo-title" label={eeoPage.eyebrow} title={eeoPage.h1} />
      <Prose
        label={eeoPage.proseLabel}
        sections={sections}
        updated={lastUpdated ? `${eeoPage.lastUpdatedLabel} ${lastUpdated}` : undefined}
      />
      <RowList
        head={{
          id: accommodation.id,
          label: accommodation.label,
          title: accommodation.heading,
          ...(accommodationBody ? { blurb: accommodationBody } : {}),
        }}
        rows={[
          contact
            ? { title: contact }
            : { title: accommodation.fallbackLink.label, href: accommodation.fallbackLink.href },
        ]}
      />
      <RowList
        head={{ id: notices.id, label: notices.label, title: notices.heading, blurb: notices.body }}
        tone="night"
        rows={[{ title: notices.link.label, href: notices.link.href }]}
      />
    </NightBlocks>
  );
}
