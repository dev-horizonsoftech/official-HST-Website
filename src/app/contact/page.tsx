import { contact } from "@/content/contact";
import { confirmed } from "@/lib/content";
import { fieldCopy, formChrome, formOutcome } from "@/lib/forms/copy";
import { buildMetadata } from "@/lib/metadata";
import { Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { ArrowLink } from "@/components/ui/arrow-link";
import { BoxedCard } from "@/components/ui/card";
import { FactList, PageHeader, ProcessSteps, SectionHeading, sectionContentSpacing } from "@/components/sections";

export const metadata = buildMetadata(contact.meta);

/** Contact marker on the horizon (design pages.md section 4). */
const CONTACT_MARKER = 88;

export default function ContactPage() {
  const { form, details, whatHappens, careersLine } = contact;
  // The aside heading shows only when at least one contact fact is confirmed.
  const hasDetails = details.items.some((item) => confirmed(item.value));

  return (
    <>
      <PageHeader eyebrow={contact.eyebrow} title={contact.h1} lead={contact.lead} marker={CONTACT_MARKER} />

      <Section id={form.id} labelledBy={`${form.id}-title`}>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <SectionHeading id={`${form.id}-title`} title={form.heading} />
            <div className="mt-10 lg:mt-12">
              <ContactForm
                fields={fieldCopy(form.fields)}
                outcome={formOutcome(form)}
                chrome={formChrome()}
              />
            </div>
          </div>

          <aside
            aria-labelledby={hasDetails ? `${details.id}-title` : undefined}
            className="col-span-4 mt-14 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:mt-0"
          >
            {hasDetails ? (
              <BoxedCard className="mb-6">
                <h2 id={`${details.id}-title`} className="text-h4">
                  {details.heading}
                </h2>
                <div className="mt-4">
                  <FactList facts={details.items} layout="stacked" />
                </div>
              </BoxedCard>
            ) : null}
            <p className="text-meta">
              <ArrowLink href={careersLine.href}>{careersLine.label}</ArrowLink>
            </p>
          </aside>
        </Grid>
      </Section>

      <Section surface="stone" id={whatHappens.id} labelledBy={`${whatHappens.id}-title`}>
        <SectionHeading id={`${whatHappens.id}-title`} title={whatHappens.heading} />
        <div className={sectionContentSpacing}>
          <ProcessSteps steps={whatHappens.steps} />
        </div>
      </Section>
    </>
  );
}
