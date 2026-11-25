import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, serviceDetail, serviceEyebrow, serviceMarker, services, servicesIndex } from "@/content/services";
import { isShown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { ArrowLink } from "@/components/ui/arrow-link";
import {
  CapabilityList,
  CtaBand,
  FaqList,
  FeatureList,
  HorizonRule,
  PageHeader,
  ProcessSteps,
  SectionHeading,
  ServiceGrid,
  sectionContentSpacing,
} from "@/components/sections";

/**
 * The complete page must be static. With Partial Prefetching on, an unlisted
 * slug would otherwise get the App Shell first and a 200 status before
 * notFound() streams in; this makes the first request wait, so it is a 404.
 */
export const ensureStatic = "navigation";

/** All six services prerender at build time. Any other slug calls notFound(). */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return service ? buildMetadata(service.meta) : {};
}

/*
 * Section order follows docs/copy/services.md (capabilities, engagement,
 * outcomes, FAQ). Component choice follows the content shape: capabilities
 * are titled items (FeatureList), outcomes are plain lines (CapabilityList).
 * Surfaces alternate paper / stone; a HorizonRule separates the two paper
 * sections when the engagement steps are confirmed.
 */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const marker = serviceMarker(service);
  const { capabilities, engagement, outcomes, faq, cta, candidateLink } = service;
  const { related } = serviceDetail;

  return (
    <>
      <PageHeader
        eyebrow={serviceEyebrow(service)}
        title={service.h1}
        lead={service.intro}
        cta={cta.action}
        marker={marker}
      />

      <Section id="capabilities" labelledBy="capabilities-title">
        <SectionHeading id="capabilities-title" title={capabilities.heading} />
        <div className={sectionContentSpacing}>
          <FeatureList items={capabilities.items} columns={2} />
        </div>
      </Section>

      {/* Hidden until the sponsor confirms the engagement steps (services.ts engagementConfirm). */}
      {isShown(engagement) ? (
        <>
          <HorizonRule marker={marker} />
          <Section id="engagement" labelledBy="engagement-title">
            <SectionHeading id="engagement-title" title={engagement.heading} />
            <div className={sectionContentSpacing}>
              <ProcessSteps steps={engagement.steps} />
            </div>
          </Section>
        </>
      ) : null}

      <Section surface="stone" id="outcomes" labelledBy="outcomes-title">
        <SectionHeading id="outcomes-title" title={outcomes.heading} />
        <div className={sectionContentSpacing}>
          <CapabilityList items={outcomes.items} />
        </div>
        {candidateLink ? (
          <div className="mt-10">
            <ArrowLink href={candidateLink.href}>{candidateLink.label}</ArrowLink>
          </div>
        ) : null}
      </Section>

      <Section id="faq" labelledBy="faq-title">
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <SectionHeading id="faq-title" title={faq.heading} />
          </div>
          <div className="col-span-4 mt-12 md:col-span-8 lg:col-span-8 lg:col-start-5 lg:mt-0">
            <FaqList id="faq-list" items={faq.items} />
          </div>
        </Grid>
      </Section>

      <Section surface="stone" id={related.id} labelledBy={`${related.id}-title`}>
        <SectionHeading id={`${related.id}-title`} title={related.heading} />
        <div className={sectionContentSpacing}>
          <ServiceGrid
            services={services}
            variant="cards"
            linkLabel={servicesIndex.cardLinkLabel}
            excludeSlug={service.slug}
          />
        </div>
      </Section>

      <CtaBand id="close-title" title={cta.title} cta={cta.action} />
    </>
  );
}
