import { jobSeekers } from "@/content/jobSeekers";
import { resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import type { JsonLdObject } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqItems } from "@/components/home/HomeFaq";
import { CloseBand, FaqSplit, NightBlocks, PageHero, type FaqTab } from "@/components/home/night";

export const metadata = buildMetadata(jobSeekers.faq.meta);

/** FAQPage structured data from confirmed items only (strict gate in every mode). */
function faqJsonLd(): JsonLdObject {
  const items = jobSeekers.faq.groups.flatMap((group) => shown(group.items));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: resolveText(item.answer) },
    })),
  };
}

/** One tab per group with at least one visible, answered question; gated questions are absent. */
function faqTabs(): FaqTab[] {
  return jobSeekers.faq.groups
    .map((group) => ({ key: group.id, label: group.heading, items: faqItems(group.items, group.items.length) }))
    .filter((tab) => tab.items.length > 0);
}

/**
 * /jobs/faq (prd-jobs.md page 5; v3 per docs/design/v3/pages.md): the night PageHero, the FAQ
 * split with one tab per group (every answer readable without JS), then the resume close band.
 */
export default function JobSeekerFaqPage() {
  const { faq, list, resumeLink } = jobSeekers;

  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <PageHero id="jobs-faq-title" label={faq.eyebrow} title={faq.h1} lead={faq.lead} />
      <NightBlocks>
        <FaqSplit
          head={{ id: `${faq.split.id}-heading`, label: faq.split.label, title: faq.split.heading }}
          tabs={faqTabs()}
          prompt={`${faq.close.heading} ${faq.close.body}`}
          cta={faq.close.action}
        />
        <CloseBand
          head={{
            id: `${list.resumePrompt.id}-heading`,
            label: list.resumePrompt.label,
            title: list.resumePrompt.heading,
            blurb: list.resumePrompt.body,
          }}
          doors={[resumeLink, { label: list.eyebrow, href: list.meta.path }]}
        />
      </NightBlocks>
    </>
  );
}
