import { home } from "@/content/home";
import { services, servicesIndex } from "@/content/services";
import { isShown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { organizationJsonLd } from "@/lib/seo";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowLink } from "@/components/ui/arrow-link";
import {
  CtaBand,
  FeatureList,
  Hero,
  HorizonRule,
  SectionHeading,
  ServiceGrid,
  SplitStatement,
  sectionContentSpacing,
} from "@/components/sections";

export const metadata = buildMetadata(home.meta);

/** Home marker on the horizon (design pages.md section 4). */
const HOME_MARKER = 62;

export default function HomePage() {
  const { hero, problem, whatWeDo, services: servicesSection, wayOfWorking, history, close } = home;
  const showWayOfWorking = isShown(wayOfWorking);
  const showHistory = isShown(history);

  return (
    <>
      {/* Organization structured data for the site root: confirmed company facts only (HS-019). */}
      <JsonLd data={organizationJsonLd()} />

      <Hero
        title={hero.title}
        lead={hero.lead}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        marker={HOME_MARKER}
      />

      <Section id={problem.id} labelledBy={`${problem.id}-title`}>
        <SplitStatement id={`${problem.id}-title`} statement={problem.heading} body={problem.body} />
      </Section>

      <HorizonRule />

      <Section id={whatWeDo.id} labelledBy={`${whatWeDo.id}-title`}>
        <SectionHeading id={`${whatWeDo.id}-title`} title={whatWeDo.heading} lead={whatWeDo.intro} />
        <div className={sectionContentSpacing}>
          <FeatureList items={whatWeDo.items} columns={3} numbered />
        </div>
      </Section>

      <Section surface="stone" id={servicesSection.id} labelledBy={`${servicesSection.id}-title`}>
        <SectionHeading
          id={`${servicesSection.id}-title`}
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.heading}
          lead={servicesSection.body}
          align="split"
        />
        <div className={sectionContentSpacing}>
          <ServiceGrid services={services} variant="cards" linkLabel={servicesIndex.cardLinkLabel} />
        </div>
        <div className="mt-12">
          <ArrowLink href={servicesSection.cta.href}>{servicesSection.cta.label}</ArrowLink>
        </div>
      </Section>

      {/* Hidden until the sponsor accepts the four commitments (home.ts confirm note). */}
      {showWayOfWorking ? (
        <Section id={wayOfWorking.id} labelledBy={`${wayOfWorking.id}-title`}>
          <SectionHeading id={`${wayOfWorking.id}-title`} title={wayOfWorking.heading} />
          <div className={sectionContentSpacing}>
            <FeatureList items={wayOfWorking.items} columns={2} numbered />
          </div>
        </Section>
      ) : null}

      {/* Hidden until the founding year is confirmed (home.ts confirm note). */}
      {showHistory ? (
        <>
          {showWayOfWorking ? <HorizonRule marker={HOME_MARKER} /> : null}
          <Section id={history.id} labelledBy={`${history.id}-title`}>
            <SplitStatement
              id={`${history.id}-title`}
              statement={history.heading}
              body={[history.body]}
              link={history.link}
            />
          </Section>
        </>
      ) : null}

      {/* Proof band (home.proof) renders nothing until a client is confirmed. */}

      <CtaBand id={`${close.id}-title`} title={close.heading} body={close.body} cta={close.cta} />
    </>
  );
}
