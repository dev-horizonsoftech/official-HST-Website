import { about } from "@/content/about";
import { isShown, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/layout/Section";
import {
  CtaBand,
  FeatureList,
  HorizonRule,
  PageHeader,
  SectionHeading,
  SplitStatement,
  sectionContentSpacing,
} from "@/components/sections";

export const metadata = buildMetadata(about.meta);

/** About marker on the horizon (design pages.md section 7). */
const ABOUT_MARKER = 30;

/*
 * pages.md section 7 also lists a Timeline and a company FactList. Neither
 * renders at launch: no milestones are confirmed (the Timeline needs three)
 * and every company fact it would show (founding year, address, legal
 * entity) still carries a confirm note in company.ts.
 */
export default function AboutPage() {
  const { story, whatWeDo, principles, trust, offices, close } = about;
  const showPrinciples = isShown(principles);
  const showOffices = shown(offices.items).length > 0;

  return (
    <>
      <PageHeader eyebrow={about.eyebrow} title={about.h1} lead={about.lead} marker={ABOUT_MARKER} />

      <Section id={story.id} labelledBy={`${story.id}-title`}>
        <SplitStatement id={`${story.id}-title`} statement={story.heading} body={story.body} />
      </Section>

      <Section surface="stone" id={whatWeDo.id} labelledBy={`${whatWeDo.id}-title`}>
        <SplitStatement
          id={`${whatWeDo.id}-title`}
          statement={whatWeDo.heading}
          body={[whatWeDo.body]}
          link={whatWeDo.cta}
        />
      </Section>

      {/* Hidden until the sponsor accepts the four commitments (about.ts confirm note). */}
      {showPrinciples ? (
        <Section id={principles.id} labelledBy={`${principles.id}-title`}>
          <SectionHeading id={`${principles.id}-title`} title={principles.heading} lead={principles.intro} />
          <div className={sectionContentSpacing}>
            <FeatureList items={principles.items} columns={2} numbered />
          </div>
        </Section>
      ) : null}

      {showPrinciples ? <HorizonRule marker={ABOUT_MARKER} /> : null}
      <Section id={trust.id} labelledBy={`${trust.id}-title`}>
        <SplitStatement id={`${trust.id}-title`} statement={trust.heading} body={[trust.body]} />
      </Section>

      {/* Renders once the headquarters (or India office) is confirmed in company.ts. */}
      {showOffices ? (
        <Section surface="stone" id={offices.id} labelledBy={`${offices.id}-title`}>
          <SectionHeading id={`${offices.id}-title`} title={offices.heading} />
          <div className={sectionContentSpacing}>
            <FeatureList items={offices.items} columns={2} />
          </div>
        </Section>
      ) : null}

      {/* The people section (about.people) stays hidden until leadership is confirmed. */}

      <CtaBand id={`${close.id}-title`} title={close.heading} cta={close.cta} secondary={close.secondary} />
    </>
  );
}
