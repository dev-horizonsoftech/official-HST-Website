import { Suspense } from "react";
import { careers } from "@/content/careers";
import {
  previewContent as p,
  sampleJobs,
  sampleSkillAreas,
  sampleSkillNames,
  sampleToday,
} from "@/content/preview-content";
import type { Job } from "@/content/types";
import { fieldCopy, formChrome, formOutcome, candidateFormCopy, requestTalentFormCopy } from "@/lib/forms/copy";
import { jobKey, parseJobQuery } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { CandidateForm } from "@/components/forms/CandidateForm";
import { RequestTalentForm } from "@/components/forms/RequestTalentForm";
import { JobCard } from "@/components/jobs/JobCard";
import { JobList, JobListSkeleton } from "@/components/jobs/JobList";
import { JobSearchBar } from "@/components/jobs/JobSearchBar";
import {
  AudienceDoors,
  EmptyState,
  Eyebrow,
  FactRows,
  FaqList,
  FaqSection,
  IndexNumeral,
  IndustryGrid,
  ProcessSteps,
  Prose,
  RailSection,
  SectionAction,
  SectionHeading,
  ServiceGrid,
  SkillAreaGrid,
  sectionContentSpacing,
} from "@/components/sections";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Badge, Chip } from "@/components/ui/badge";
import { BoxedCard } from "@/components/ui/card";

export const metadata = buildMetadata(p.meta, { noIndex: true });

const L = p.labels;
const ACTION = "/system/content";
const previewJobHref = (job: Job) => `/system/content/job?key=${jobKey(job)}`;
const skillSlugs = sampleSkillAreas.map((area) => area.slug);

/** Results read the URL, so they render at request time inside Suspense (cache components). */
async function JobBoardDemo({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = parseJobQuery(await searchParams, skillSlugs);
  return (
    <>
      <JobSearchBar
        action={ACTION}
        defaults={{ q: query.q, state: query.state }}
        stateOptions={p.stateOptions}
        hidden={{ skill: query.skill, type: query.type, work: query.work }}
        className="mb-10"
      />
      <JobList
        jobs={sampleJobs}
        query={query}
        today={sampleToday}
        skillNames={sampleSkillNames}
        skillOrder={skillSlugs}
        action={ACTION}
        jobHref={previewJobHref}
        resumeLink={p.resumeLink}
      />
    </>
  );
}

function Label({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="mb-8 text-h3 font-sans font-semibold">
      {children}
    </h2>
  );
}

export default function ContentPreviewPage(props: PageProps<"/system/content">) {
  const sixServices = p.services;
  return (
    <>
      <header className="pt-8 pb-section-sm lg:pt-12">
        <Container>
          <Eyebrow dot>{L.primitives}</Eyebrow>
          <h1 className="mt-4 text-h1">{p.h1}</h1>
          <p className="mt-5 max-w-measure text-lead text-soft">{p.lead}</p>
        </Container>
      </header>

      <Section id="primitives" labelledBy="primitives-title">
        <Label id="primitives-title">{L.primitives}</Label>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Neutral</Badge>
          <Badge variant="accent">New</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="error">Error</Badge>
          <span className="surface-ink rounded-full p-2">
            <Badge variant="ink">Ink</Badge>
          </span>
          <Chip label="Sample filter" removeHref={ACTION} removeLabel="Remove Sample filter" />
        </div>
        <div className="mt-8 flex flex-wrap items-end gap-10">
          <Eyebrow dot>Sample eyebrow</Eyebrow>
          <IndexNumeral>01</IndexNumeral>
          <IndexNumeral size="title">02</IndexNumeral>
        </div>
        <BoxedCard interactive className="mt-8 max-w-narrow">
          <p className="text-soft">{p.sectionLead}</p>
        </BoxedCard>
      </Section>

      <Section id="headings" labelledBy="headings-title">
        <Label id="headings-title">{L.headings}</Label>
        <SectionHeading
          id="headings-sample-a"
          eyebrow="Sample eyebrow"
          eyebrowDot
          title={p.sectionTitle}
          lead={p.sectionLead}
          action={p.emptyAction}
        />
        <SectionAction action={p.emptyAction} />
        <SectionHeading
          id="headings-sample-b"
          className="mt-16"
          title={p.sectionTitle}
          tone="split-tone"
          titleMuted={p.sectionTitleMuted}
        />
        <SectionHeading id="headings-sample-c" className="mt-16" align="split" eyebrow="Sample" title={p.sectionTitle} lead={p.sectionLead} reveal={false} />
      </Section>

      <Section id="facts" labelledBy="facts-title">
        <Label id="facts-title">{L.facts}</Label>
        <div className="flex flex-col gap-12">
          <FactRows facts={p.facts} />
          <FactRows facts={p.facts} variant="strip" />
          <FactRows facts={p.facts} variant="display" />
          <div>
            <p className="mb-4 meta">{L.stripFallback}</p>
            <FactRows facts={p.twoFacts} variant="strip" />
          </div>
        </div>
      </Section>

      <Section id="services" labelledBy="services-title">
        <Label id="services-title">{L.services}</Label>
        <ServiceGrid services={sixServices} variant="cards" basePath={ACTION} />
        <div className={sectionContentSpacing}>
          <ServiceGrid services={sixServices.slice(0, 4)} variant="cards" basePath={ACTION} />
        </div>
        <div className={sectionContentSpacing}>
          <ServiceGrid services={sixServices.slice(0, 3)} variant="list" basePath={ACTION} />
        </div>
      </Section>

      <Section id="steps" labelledBy="steps-intro-title">
        <ProcessSteps
          steps={p.steps}
          intro={{ id: "steps-intro-title", eyebrow: L.steps, title: p.sectionTitle, lead: p.sectionLead, action: p.emptyAction }}
        />
        <div className={sectionContentSpacing}>
          <ProcessSteps steps={p.steps.slice(0, 3)} variant="row" />
        </div>
      </Section>

      <Section id="faq" labelledBy="faq-section-title">
        <FaqSection id="faq-split" headingId="faq-section-title" title={L.faq} lead={p.sectionLead} action={p.emptyAction} items={p.faq} />
        <div className={`${sectionContentSpacing} max-w-narrow`}>
          <FaqList id="faq-plain" items={p.faq} />
        </div>
      </Section>

      <RailSection id="rail" eyebrow={L.rail} title={p.sectionTitle} inShort={{ label: "In short", points: p.inShort }} ask={p.ask}>
        <Prose variant="article">
          <h2>{p.prose.heading}</h2>
          <p>
            {p.prose.paragraph} <strong>{p.prose.strong}</strong> {p.prose.rest}
          </p>
          <h3>{p.prose.subheading}</h3>
          <ul>
            {p.prose.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{p.prose.rest}</p>
          <p>{p.prose.rest}</p>
          <p>{p.prose.rest}</p>
        </Prose>
        <div className="mt-12">
          <FactRows facts={p.facts} />
        </div>
      </RailSection>

      <Section id="industries" labelledBy="industries-title">
        <Label id="industries-title">{L.industries}</Label>
        <IndustryGrid industries={p.industries} />
      </Section>

      <Section id="skills" labelledBy="skills-title">
        <Label id="skills-title">{L.skills}</Label>
        <SkillAreaGrid areas={sampleSkillAreas} jobs={sampleJobs} countLabel={p.skillCount} basePath={ACTION} />
      </Section>

      <Container>
        <Label id="doors-title">{L.doors}</Label>
      </Container>
      <AudienceDoors doors={p.doors} label={p.doorsLabel} />
      <Section id="doors-compact" spacing="default">
        <AudienceDoors doors={p.doors} variant="compact" label={p.doorsLabel} />
      </Section>

      <Section id="empty" labelledBy="empty-title">
        <Label id="empty-title">{L.empty}</Label>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <EmptyState field title={p.sectionTitle} body={p.sectionLead} primary={p.emptyAction} />
          <EmptyState variant="filtered" title={p.sectionTitle} body={p.sectionLead} primary={p.emptyAction} secondary={p.emptySecondary} />
          <EmptyState variant="error" title={p.sectionTitle} body={p.sectionLead} primary={p.emptyAction} />
          <BoxedCard>
            <EmptyState variant="inline" title={p.sectionTitle} body={p.sectionLead} action={p.emptyAction} />
          </BoxedCard>
        </div>
      </Section>

      <Section id="prose" labelledBy="prose-title">
        <Label id="prose-title">{L.prose}</Label>
        <Prose>
          <h2>{p.prose.heading}</h2>
          <p>
            {p.prose.paragraph} <strong>{p.prose.strong}</strong> {p.prose.rest}
          </p>
          <ul>
            {p.prose.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Prose>
      </Section>

      <Section id="jobs" labelledBy="jobs-title">
        <Label id="jobs-title">{L.jobs}</Label>
        <Suspense fallback={<JobListSkeleton />}>
          <JobBoardDemo searchParams={props.searchParams} />
        </Suspense>
        <div className="mt-10 flex flex-wrap gap-6">
          <ArrowLink href={previewJobHref(sampleJobs[2])}>{L.detailLink}</ArrowLink>
          <ArrowLink href={previewJobHref(sampleJobs[sampleJobs.length - 1])}>{L.closedLink}</ArrowLink>
        </div>
      </Section>

      <Section surface="ink" id="jobs-compact" labelledBy="jobs-compact-title" rise={false}>
        <h2 id="jobs-compact-title" className="mb-8 text-h3 font-sans font-semibold">
          {L.jobsCompact}
        </h2>
        <JobSearchBar variant="compact" action={ACTION} idPrefix="job-search-compact" className="max-w-2xl" />
      </Section>

      <Section id="job-states" labelledBy="job-states-title">
        <Label id="job-states-title">{L.jobStates}</Label>
        <div className="flex flex-col gap-12">
          <JobList jobs={[]} query={parseJobQuery({})} today={sampleToday} resumeLink={p.resumeLink} noneSecondary={p.emptySecondary} />
          <JobList jobs={sampleJobs} query={parseJobQuery({})} today={sampleToday} resumeLink={p.resumeLink} error />
          <JobListSkeleton />
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {sampleJobs.slice(0, 3).map((job) => (
              <li key={job.id}>
                <JobCard job={job} today={sampleToday} variant="compact" href={previewJobHref(job)} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="forms" labelledBy="forms-title">
        <Label id="forms-title">{L.forms}</Label>
        <div className="grid grid-cols-1 gap-12">
          <div className="max-w-narrow">
            <RequestTalentForm copy={requestTalentFormCopy()} defaultEngagement="contract-to-hire" reassurance={p.reassurance} />
          </div>
          <div className="max-w-narrow">
            <CandidateForm
              copy={candidateFormCopy("resume")}
              skillAreas={sampleSkillAreas.map((area) => ({ value: area.slug, label: area.name }))}
              reassurance={p.reassurance}
            />
          </div>
          <div className="max-w-narrow">
            <ApplicationForm
              fields={{ ...fieldCopy(careers.apply.fields), role: { label: careers.apply.fields.role.label, optional: true } }}
              roles={[]}
              generalRoleLabel={careers.apply.fields.role.generalOption}
              outcome={formOutcome(careers.apply)}
              chrome={formChrome()}
              jobRef={{ value: sampleJobs[0].id, title: sampleJobs[0].title, label: candidateFormCopy("job").applyingFor }}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
