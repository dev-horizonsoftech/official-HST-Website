import { careers, jobs } from "@/content/careers";
import { indexLabel } from "@/lib/content";
import { fieldCopy, formChrome, formOutcome } from "@/lib/forms/copy";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/layout/Section";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { ArrowLink } from "@/components/ui/arrow-link";
import {
  FeatureList,
  JobList,
  PageHeader,
  SectionHeading,
  sectionContentSpacing,
} from "@/components/sections";

export const metadata = buildMetadata(careers.meta);

/** Careers marker on the horizon (design pages.md section 4). */
const CAREERS_MARKER = 75;

export default function CareersPage() {
  const { whatItsLike, who, openRoles, apply, close } = careers;
  const roles = jobs.map((job) => ({ slug: job.slug, title: job.title }));
  const { role: roleField, ...fields } = apply.fields;

  return (
    <>
      <PageHeader eyebrow={careers.eyebrow} title={careers.h1} lead={careers.lead} marker={CAREERS_MARKER} />

      <Section id={whatItsLike.id} labelledBy={`${whatItsLike.id}-title`}>
        <SectionHeading id={`${whatItsLike.id}-title`} title={whatItsLike.heading} lead={whatItsLike.body} />
        <div className={sectionContentSpacing}>
          <FeatureList items={whatItsLike.items} columns={2} />
        </div>
      </Section>

      <Section surface="stone" id={who.id} labelledBy={`${who.id}-title`}>
        <SectionHeading id={`${who.id}-title`} title={who.heading} lead={who.body} align="split" />
      </Section>

      <Section id={openRoles.id} labelledBy={`${openRoles.id}-title`}>
        <SectionHeading
          id={`${openRoles.id}-title`}
          title={openRoles.heading}
          index={jobs.length > 0 ? indexLabel(jobs.length) : undefined}
        />
        <div className={sectionContentSpacing}>
          <JobList jobs={jobs} empty={openRoles.empty} applyLink={openRoles.applyLink} />
        </div>
      </Section>

      <Section surface="stone" id={apply.id} labelledBy={`${apply.id}-title`}>
        <div className="max-w-narrow">
          <SectionHeading id={`${apply.id}-title`} title={apply.heading} lead={apply.body} />
          <div className="mt-10 lg:mt-12">
            <ApplicationForm
              fields={{ ...fieldCopy(fields), role: { label: roleField.label, optional: roleField.optional } }}
              roles={roles}
              generalRoleLabel={roleField.generalOption}
              outcome={formOutcome(apply)}
              chrome={formChrome()}
            />
          </div>
        </div>
      </Section>

      {/* Benefits (careers.benefits) stays hidden until confirmed. */}

      <Section spacing="sm">
        <p className="flex flex-col gap-2 text-body sm:flex-row sm:items-center sm:gap-4">
          <span>{close.body}</span>
          <ArrowLink href={close.link.href}>{close.link.label}</ArrowLink>
        </p>
      </Section>
    </>
  );
}
