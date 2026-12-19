import { company } from "@/content/company";
import { engagementModels } from "@/content/engagementModels";
import { engagementModelsPage, hireTalentFaqFoot, hireTalentOverview } from "@/content/hireTalent";
import { confirmed, resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import {
  Cells,
  CloseBand,
  CompareTable,
  FaqSplit,
  ModelContractArt,
  ModelContractToHireArt,
  ModelDirectHireArt,
  NightBlocks,
  PageHero,
  Prose,
  RowList,
  strictFaqTab,
  type ProseSection,
} from "@/components/home/night";

export const metadata = buildMetadata(engagementModelsPage.meta);

const page = engagementModelsPage;

const modelArt = {
  contract: ModelContractArt,
  "contract-to-hire": ModelContractToHireArt,
  "direct-hire": ModelDirectHireArt,
};

const strictList = (items: readonly (string | { value: string; confirm?: string })[]) =>
  items.map((item) => ({ text: confirmed(item) ?? "" })).filter((item) => item.text.length > 0);

/**
 * /hire-talent/engagement-models, v3 (HS-087; pages.md section 2): night hero, the three models
 * as cells, the comparison table (confirmed rows only), who does what in each model (Prose; its
 * section ids are the model slugs, which Home and the overview link to), which one fits, the
 * FAQ and the close band.
 */
export default function EngagementModelsPage() {
  const { models, detail, comparison, model: labels, choosing, faq, close } = page;
  const shownModels = shown(engagementModels);
  const columns = shownModels.map((model) => ({ key: model.slug, label: model.name }));
  // A row renders only when it is confirmed and every cell has text; gated rows are absent, not blank.
  const rows = shown(comparison.rows)
    .filter((row) => shownModels.every((model) => row.cells[model.slug]))
    .map((row) => ({ label: row.label, cells: shownModels.map((model) => row.cells[model.slug] ?? "") }));
  const sections: ProseSection[] = shownModels.map((model) => {
    const bestFor = confirmed(model.bestFor);
    return {
      id: model.slug,
      heading: model.name,
      blocks: [
        { kind: "paragraph", text: model.oneLine },
        ...(bestFor ? [{ kind: "paragraph" as const, text: `${labels.bestForLabel}: ${bestFor}` }] : []),
        { kind: "subheading", text: labels.howItWorksHeading },
        { kind: "list", items: model.howItWorks.map((text) => ({ text })) },
        { kind: "subheading", text: labels.clientCarriesHeading },
        { kind: "list", items: strictList(model.clientCarries) },
        { kind: "subheading", text: labels.horizonCarriesHeading },
        { kind: "list", items: strictList(model.horizonCarries) },
      ],
    };
  });
  const email = confirmed(company.email);

  return (
    <NightBlocks>
      <PageHero id="engagement-models-title" label={page.eyebrow} title={page.h1} lead={page.lead} />
      <Cells
        tone="day"
        columns={3}
        artSize="small"
        head={{ id: `${models.id}-title`, label: models.label, title: models.heading }}
        cells={shownModels.map((model) => ({
          title: model.name,
          body: model.oneLine,
          art: modelArt[model.slug],
          links: [
            {
              label: hireTalentOverview.models.linkLabel.replace("{name}", model.name.toLowerCase()),
              href: `#${model.slug}`,
            },
          ],
        }))}
      />
      <CompareTable
        head={{ id: `${comparison.id}-title`, label: comparison.label, title: comparison.heading }}
        caption={comparison.caption}
        rowHeader={comparison.rowHeader}
        columns={columns}
        rows={rows}
      />
      <Prose label={detail.label} sections={sections} />
      <RowList
        tone="night"
        head={{ id: `${choosing.id}-title`, label: choosing.label, title: choosing.heading }}
        rows={choosing.scenarios.flatMap((scenario) => {
          const model = shownModels.find((item) => item.slug === scenario.model);
          return model ? [{ kind: model.name, title: scenario.text, href: `#${model.slug}` }] : [];
        })}
      />
      <FaqSplit
        head={{ id: `${faq.id}-title`, label: hireTalentFaqFoot.label, title: faq.heading }}
        tabs={[strictFaqTab("models", faq.heading, faq.items)].filter((tab) => tab.items.length > 0)}
        prompt={hireTalentFaqFoot.prompt}
        cta={hireTalentFaqFoot.link}
        email={email ? { value: email } : null}
      />
      <CloseBand
        head={{ id: close.id, label: close.label, title: close.heading, blurb: resolveText(close.body) }}
        doors={[close.cta]}
      />
    </NightBlocks>
  );
}
