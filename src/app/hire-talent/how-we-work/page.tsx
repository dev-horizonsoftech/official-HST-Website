import { company } from "@/content/company";
import { home } from "@/content/home";
import { hireTalentFaqFoot, howWeWork, process } from "@/content/hireTalent";
import { confirmed, isShown, resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import {
  Cells,
  CloseBand,
  FaqSplit,
  NightBlocks,
  PageHero,
  ProcessBlock,
  Prose,
  RowList,
  strictFaqTab,
} from "@/components/home/night";

export const metadata = buildMetadata(howWeWork.meta);

const page = howWeWork;

/**
 * /hire-talent/how-we-work, v3 (HS-087; pages.md section 2): night hero, the steps as tabs (the
 * detailed six once C6 confirms them, the generic four until then) with "you decide" after
 * each, the screening checks, our commitments, compliance, the FAQ and the close band. Each
 * gated block is absent until confirmed (strict gate).
 */
export default function HowWeWorkPage() {
  const { steps, screening, commitments, compliance, faq, close } = page;
  const stepItems = isShown(process.detailed)
    ? process.detailed.steps.map((step) => ({ title: step.title, body: resolveText(step.body) }))
    : process.generic.map((step) => ({ title: step.title, body: resolveText(step.body) }));
  const checks = screening.checks
    .map((check) => confirmed(check))
    .filter((text): text is string => Boolean(text))
    .map((title) => ({ title }));
  const commitmentRows = shown(commitments.items).map((item) => ({
    title: item.title,
    description: resolveText(item.body),
  }));
  const email = confirmed(company.email);

  return (
    <NightBlocks>
      <PageHero id="how-we-work-title" label={page.eyebrow} title={page.h1} lead={resolveText(page.lead)} />
      <ProcessBlock
        head={{ id: `${steps.id}-title`, label: steps.label, title: steps.heading }}
        steps={stepItems}
        tabsLabel={home.process.tabsLabel}
        stepOf={home.process.stepOf}
        chip={home.process.chip}
      />
      <Cells
        tone="day"
        columns={3}
        head={{ id: `${screening.id}-title`, label: screening.label, title: screening.heading, blurb: screening.intro }}
        cells={checks}
      />
      <RowList
        head={{ id: `${commitments.id}-title`, label: commitments.label, title: commitments.heading }}
        rows={commitmentRows}
      />
      {isShown(compliance) ? (
        <Prose
          label={compliance.heading}
          sections={[
            { id: compliance.id, heading: compliance.heading, blocks: [{ kind: "paragraph", text: compliance.body }] },
          ]}
        />
      ) : null}
      <FaqSplit
        head={{ id: `${faq.id}-title`, label: hireTalentFaqFoot.label, title: faq.heading }}
        tabs={[strictFaqTab("process", faq.heading, faq.items)].filter((tab) => tab.items.length > 0)}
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
