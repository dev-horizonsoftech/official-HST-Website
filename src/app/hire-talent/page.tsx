import { company } from "@/content/company";
import { engagementModels } from "@/content/engagementModels";
import { home } from "@/content/home";
import { hireTalentFaqFoot, hireTalentOverview, process } from "@/content/hireTalent";
import { skillAreasPageExists } from "@/content/nav";
import { MIN_CONFIRMED_SKILL_AREAS, skillAreas } from "@/content/skillAreas";
import { confirmed, isShown, resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import {
  Cells,
  CloseBand,
  FaqSplit,
  ModelContractArt,
  ModelContractToHireArt,
  ModelDirectHireArt,
  NightBlocks,
  PageHero,
  ProcessBlock,
  RowList,
  strictFaqTab,
} from "@/components/home/night";

export const metadata = buildMetadata(hireTalentOverview.meta);

const page = hireTalentOverview;

const modelArt = {
  contract: ModelContractArt,
  "contract-to-hire": ModelContractToHireArt,
  "direct-hire": ModelDirectHireArt,
};

/**
 * /hire-talent, v3 (HS-087; docs/design/v3/pages.md section 2): night hero with the doors and
 * the section index, the models as day cells, the four steps with "you decide" after each, the service
 * template, the confirmed skill areas, what we do not do, the FAQ and the close band. Every
 * unconfirmed item goes through the strict gate (the night blocks cannot tag).
 */
export default function HireTalentPage() {
  const { models, skills, howItWorks, template, notDo, faq, close } = page;
  const confirmedAreas = shown(skillAreas);
  const showSkills = confirmedAreas.length >= MIN_CONFIRMED_SKILL_AREAS;
  const index = page.index.links.filter(
    (link) => link.href !== "/hire-talent/skill-areas" || skillAreasPageExists(),
  );
  // Detailed step titles and first sentences once C6 confirms them; the generic four until then.
  const steps = isShown(process.detailed)
    ? process.detailed.steps.map((step) => ({ title: step.title, body: resolveText(step.body).split(". ")[0] + "." }))
    : process.generic.map((step) => ({ title: step.title, body: resolveText(step.body) }));
  const notDoRows = notDo.items
    .map((item) => confirmed(item))
    .filter((text): text is string => Boolean(text))
    .map((title) => ({ title }));
  const email = confirmed(company.email);

  return (
    <NightBlocks>
      <PageHero
        id="hire-talent-title"
        label={page.eyebrow}
        title={page.h1}
        lead={page.lead}
        doors={[page.cta, page.secondary]}
        index={{ label: page.index.label, links: index }}
      />
      {/* Outside Home the models are day cells with the drawings at 120 (pages.md section 4: no video, no split). */}
      <Cells
        tone="day"
        columns={3}
        artSize="small"
        head={{ id: `${models.id}-title`, label: models.label, title: models.heading, blurb: models.intro }}
        cells={shown(engagementModels).map((model) => ({
          title: model.name,
          body: model.oneLine,
          art: modelArt[model.slug],
          links: [
            {
              label: models.linkLabel.replace("{name}", model.name.toLowerCase()),
              href: `/hire-talent/engagement-models#${model.slug}`,
            },
          ],
        }))}
      />
      <ProcessBlock
        head={{ id: `${howItWorks.id}-title`, label: howItWorks.label, title: howItWorks.heading, blurb: howItWorks.intro }}
        steps={steps}
        tabsLabel={home.process.tabsLabel}
        stepOf={home.process.stepOf}
        chip={home.process.chip}
      />
      <Cells
        tone="day"
        columns={4}
        head={{ id: `${template.id}-title`, label: template.label, title: template.heading }}
        cells={template.items}
      />
      {showSkills ? (
        <Cells
          tone="night"
          columns={4}
          head={{ id: `${skills.id}-title`, label: skills.label, title: skills.heading, blurb: skills.intro }}
          cells={confirmedAreas.map((area) => ({
            title: area.name,
            body: `${area.summary} ${skills.rolesLabel} ${area.exampleRoles.slice(0, 3).join(", ")}.`,
            links: [skills.link],
          }))}
        />
      ) : null}
      <RowList
        head={{ id: `${notDo.id}-title`, label: notDo.label, title: notDo.heading, blurb: notDo.intro }}
        rows={notDoRows}
      />
      <FaqSplit
        head={{ id: `${faq.id}-title`, label: hireTalentFaqFoot.label, title: faq.heading }}
        tabs={[strictFaqTab("employers", faq.heading, faq.items)].filter((tab) => tab.items.length > 0)}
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
