import { requestTalentForm } from "@/content/forms";
import { requestTalentPage } from "@/content/hireTalent";
import { confirmed, resolveText } from "@/lib/content";
import { requestTalentFormCopy } from "@/lib/forms/copy";
import { buildMetadata } from "@/lib/metadata";
import { RequestTalentForm } from "@/components/forms/RequestTalentForm";
import { Cells, NightBlocks, PageHero, RowList, type CellItem } from "@/components/home/night";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FormSplit } from "@/components/sections";

/** Not noindexed: it is the landing page for "IT staffing request" searches (prd-hire-talent.md, page 5). */
export const metadata = buildMetadata(requestTalentPage.meta);

const { form, next, direct, jobSeekers } = requestTalentPage;

/* Strict gate (HS-089): unconfirmed steps and direct contact rows stay out in every mode. */
const steps = next.steps.flatMap((step) => {
  const text = confirmed(step);
  return text ? [{ title: text }] : [];
});
const directLinks = direct.items.flatMap((item) => {
  const label = confirmed(item.value);
  const href = confirmed(item.href);
  return label && href ? [{ label, href }] : [];
});
/* Cells 2 once direct contact is confirmed; until then the job seekers line sits beside the form. */
const cells: CellItem[] =
  directLinks.length > 0
    ? [
        { title: direct.heading, links: directLinks },
        { title: jobSeekers.text, links: [jobSeekers.link] },
      ]
    : [];

/** pages.md section 2: night hero without doors, then FormSplit, RowList (`.next`), Cells 2 (`.direct`, `.jobSeekers`). */
export default function RequestTalentPage() {
  return (
    <NightBlocks>
      <PageHero
        id="request-talent-title"
        label={requestTalentPage.eyebrow}
        title={requestTalentPage.h1}
        lead={resolveText(requestTalentPage.lead)}
      />

      <FormSplit
        id={`${form.id}-title`}
        anchor={form.id}
        label={requestTalentPage.eyebrow}
        title={form.heading}
        aside={
          cells.length === 0 ? (
            <p className="flex flex-col items-start gap-1 text-base/[1.7] font-light">
              {jobSeekers.text}
              <ArrowLink href={jobSeekers.link.href}>{jobSeekers.link.label}</ArrowLink>
            </p>
          ) : null
        }
      >
        {/* One form; the `?type=` prefill is read on the client (useQueryParam). */}
        <RequestTalentForm copy={requestTalentFormCopy()} />
      </FormSplit>

      <RowList tone="night" head={{ id: `${next.id}-title`, label: requestTalentForm.next.label, title: next.heading }} rows={steps} />

      <Cells tone="day" columns={2} cells={cells} />
    </NightBlocks>
  );
}
