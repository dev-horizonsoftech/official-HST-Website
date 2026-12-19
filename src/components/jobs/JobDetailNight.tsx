import { company } from "@/content/company";
import { jobBoardUi, jobTerms, type JobBoardUi, type JobTerms } from "@/content/jobs";
import { jobNotices, jobSeekers } from "@/content/jobSeekers";
import type { Job, Link } from "@/content/types";
import { confirmed, resolveText } from "@/lib/content";
import {
  engagementLabel,
  jobPath,
  jobPostingJsonLd,
  jobSearchHref,
  locationLabel,
  payLabel,
  postedLabel,
} from "@/lib/jobs";
import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CloseBand,
  FactRail,
  NightBlocks,
  PageHero,
  Prose,
  RowList,
  type FactRow,
  type ProseSection,
  type RowItem,
} from "@/components/home/night";

export type JobDetailNightProps = {
  job: Job;
  /** ISO date for the posted label. */
  today: string;
  /** Display name of the job's skill area. */
  skillName?: string;
  /** Up to 3 open roles (`similarJobs(job)`); the block is absent when empty. */
  similar?: readonly Job[];
  /** Detail link per job (default `/jobs/{id}-{slug}`). */
  jobHref?: (job: Job) => string;
  /** Apply target (default `/jobs/{key}/apply`). */
  applyHref?: string;
  /** Search route for the closed-role "similar roles" door (default "/jobs"). */
  searchBase?: string;
  /** JobPosting JSON-LD for open roles (default true). */
  structuredData?: boolean;
  ui?: JobBoardUi;
  terms?: JobTerms;
};

/** The description as Prose sections; confirmed work authorization only (A5). */
export function jobProseSections(job: Job, ui: JobBoardUi = jobBoardUi): ProseSection[] {
  const { sections } = ui.detail;
  const list = (items: readonly string[]) => ({ kind: "list" as const, items: items.map((text) => ({ text })) });
  const workAuthorization = confirmed(job.workAuthorization);
  return [
    {
      id: "overview",
      heading: sections.overview,
      blocks: job.description.overview.map((text) => ({ kind: "paragraph" as const, text })),
    },
    { id: "responsibilities", heading: sections.responsibilities, blocks: [list(job.description.responsibilities)] },
    { id: "requirements", heading: sections.requirements, blocks: [list(job.description.requirements)] },
    ...(job.description.niceToHave.length > 0
      ? [{ id: "nice-to-have", heading: sections.niceToHave, blocks: [list(job.description.niceToHave)] }]
      : []),
    ...(workAuthorization
      ? [{ id: "work-authorization", heading: sections.workAuthorization, blocks: [{ kind: "paragraph" as const, text: workAuthorization }] }]
      : []),
  ];
}

/** The fact rail: location, arrangement, type, duration, pay, skill, client (gated), posted. */
export function jobFacts(job: Job, today: string, skillName?: string, ui: JobBoardUi = jobBoardUi, terms: JobTerms = jobTerms): FactRow[] {
  const labels = ui.detail.facts;
  const pay = payLabel(job, terms);
  const clientType = confirmed(job.clientType);
  return [
    { label: labels.location, value: locationLabel(job, terms) },
    { label: labels.work, value: terms.remotePolicy[job.remotePolicy] },
    { label: labels.type, value: terms.engagement[job.engagementType] },
    ...(job.duration && job.engagementType !== "direct-hire" ? [{ label: labels.duration, value: job.duration }] : []),
    ...(pay ? [{ label: labels.pay, value: pay }] : []),
    ...(skillName ? [{ label: labels.skill, value: skillName }] : []),
    ...(clientType ? [{ label: ui.detail.sections.client, value: clientType }] : []),
    { label: labels.posted, value: postedLabel(job, today, terms) },
  ];
}

/** Shared notices as rows: fraud alert, accommodation, pay note (with pay, once counsel confirms), EEO footer (counsel). */
export function jobNoticeRows(job: Job, ui: JobBoardUi = jobBoardUi): RowItem[] {
  const { fraud, accommodation, payNote, eeoJobFooter } = jobNotices;
  const withContact = resolveText([accommodation.withContact]);
  const payText = job.pay ? confirmed(payNote.text) : undefined;
  const eeo = confirmed(eeoJobFooter);
  return [
    { title: fraud.link.label, description: resolveText(fraud.sentence), href: fraud.link.href },
    withContact
      ? { title: accommodation.fallbackLink.label, description: withContact }
      : { title: accommodation.fallbackLink.label, description: accommodation.fallback, href: accommodation.fallbackLink.href },
    ...(payText ? [{ title: payNote.heading, description: payText }] : []),
    ...(eeo ? [{ title: ui.detail.notices.eeo, description: eeo }] : []),
  ];
}

/**
 * One role in v3 (prd-jobs.md page 2; docs/design/v3/pages.md /jobs/[key]): the night PageHero
 * with the job title and its facts line, the FactRail beside the description in Prose, similar
 * roles, the notices, and the apply close band. Closed roles keep their page with the closed
 * notice in the band (no apply action) and no JSON-LD.
 */
export function JobDetailNight({
  job,
  today,
  skillName,
  similar = [],
  jobHref = jobPath,
  applyHref,
  searchBase = "/jobs",
  structuredData = true,
  ui = jobBoardUi,
  terms = jobTerms,
}: JobDetailNightProps) {
  const open = job.status === "open";
  const { detail } = ui;
  const apply: Link = { label: detail.applyDoor, href: applyHref ?? `${jobPath(job)}/apply` };
  const similarDoor: Link = { label: detail.closed.similar, href: jobSearchHref({ skill: [job.skillArea] }, searchBase) };
  const jsonLd =
    open && structuredData ? jobPostingJsonLd(job, { name: company.name, url: company.siteUrl }, absoluteUrl) : undefined;
  const factsLine = [
    locationLabel(job, terms),
    engagementLabel(job, terms),
    open ? postedLabel(job, today, terms) : terms.closedBadge,
  ].join(terms.separator);
  const heroLabel = detail.heroLabel.replace("{idLabel}", terms.idLabel).replace("{id}", job.id);

  return (
    <>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      <PageHero
        id="job-title"
        label={heroLabel}
        title={job.title}
        meta={factsLine}
        doors={open ? [apply, { label: detail.back, href: searchBase }] : [similarDoor, { label: detail.back, href: searchBase }]}
      />
      <NightBlocks>
        <Prose
          label={detail.descriptionLabel}
          sections={jobProseSections(job, ui)}
          aside={<FactRail label={detail.factsLabel} facts={jobFacts(job, today, skillName, ui, terms)} />}
        />
        <RowList
          head={{ id: "similar-roles-heading", label: detail.similarLabel, title: detail.similar }}
          rows={similar.map((other) => ({
            title: other.title,
            kind: engagementLabel(other, terms),
            description: locationLabel(other, terms),
            href: jobHref(other),
          }))}
        />
        <RowList
          head={{ id: `${detail.notices.id}-heading`, label: detail.notices.label, title: detail.notices.heading }}
          rows={jobNoticeRows(job, ui)}
        />
        <CloseBand
          head={
            open
              ? { id: "apply-heading", label: detail.closeLabel, title: jobSeekers.detail.applyBand.heading }
              : { id: "apply-heading", label: terms.closedBadge, title: detail.closed.title, blurb: detail.closed.body }
          }
          doors={[open ? apply : similarDoor, jobSeekers.resumeLink]}
        />
      </NightBlocks>
    </>
  );
}
