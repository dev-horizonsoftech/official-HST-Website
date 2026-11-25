import { services, servicesIndex } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/layout/Section";
import { CtaBand, PageHeader, SectionHeading, ServiceGrid, sectionContentSpacing } from "@/components/sections";

export const metadata = buildMetadata(servicesIndex.meta);

/** Services index marker on the horizon (design pages.md section 5). */
const SERVICES_MARKER = 50;

/*
 * pages.md section 5 places ProcessSteps on stone between the list and the
 * CtaBand. It renders nothing here: every engagement step is unconfirmed
 * (services.ts engagementConfirm) and no shared steps exist in the copy.
 */
export default function ServicesPage() {
  const { byProblem, notSure } = servicesIndex;

  return (
    <>
      <PageHeader
        eyebrow={servicesIndex.eyebrow}
        title={servicesIndex.h1}
        lead={servicesIndex.intro}
        marker={SERVICES_MARKER}
      />

      <Section id={byProblem.id} labelledBy={`${byProblem.id}-title`}>
        <SectionHeading id={`${byProblem.id}-title`} title={byProblem.heading} />
        <div className={sectionContentSpacing}>
          <ServiceGrid services={services} variant="list" linkLabel={servicesIndex.cardLinkLabel} />
        </div>
      </Section>

      <CtaBand id={`${notSure.id}-title`} title={notSure.heading} body={notSure.body} cta={notSure.cta} />
    </>
  );
}
