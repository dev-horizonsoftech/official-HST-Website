import { notFound } from "next/navigation";
import { solutionsPageExists } from "@/content/nav";
import { solutions } from "@/content/solutions";
import { isShown, resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import {
  Cells,
  CloseBand,
  NightBlocks,
  PageHero,
  ProcessBlock,
  RowList,
  type RowItem,
} from "@/components/home/night";

export const metadata = buildMetadata(solutions.meta);

/**
 * /solutions, v3 (HS-090; docs/design/v3/pages.md section 2): project work beside staffing.
 * Night hero with the section index, the project types (each gated on C17), the project
 * template and how a project runs (both C17), staff or project, and the close band. Strict
 * gate in every mode (the night blocks cannot tag), so with nothing confirmed the page reads
 * hero, staff or project, close. The route itself stays gated by `solutionsPageExists`.
 */
export default function SolutionsPage() {
  if (!solutionsPageExists()) notFound();

  const { projects, template, howProjectsRun, staffOrProject, close } = solutions;
  const rows: RowItem[] = shown(solutions.items).map((item) => ({
    title: item.name,
    kind: projects.label,
    description: item.problem,
  }));
  const showTemplate = isShown(template);
  const showProcess = isShown(howProjectsRun);
  const staffId = `${staffOrProject.id}-title`;

  const index = [
    ...(rows.length > 0 ? [{ label: projects.title, href: `#${projects.id}` }] : []),
    ...(showProcess ? [{ label: howProjectsRun.heading, href: `#${howProjectsRun.id}` }] : []),
    { label: staffOrProject.heading, href: `#${staffId}` },
  ];

  return (
    <NightBlocks>
      <PageHero
        id="solutions-hero-title"
        label={solutions.eyebrow}
        title={solutions.h1}
        lead={resolveText(solutions.lead)}
        index={index.length > 1 ? { label: solutions.jumpLabel, links: index } : undefined}
      />
      <RowList head={projects} rows={rows} />
      {showTemplate ? (
        <Cells
          head={{ id: template.id, label: template.label, title: template.title }}
          columns={3}
          cells={template.cells}
        />
      ) : null}
      {showProcess ? (
        <ProcessBlock
          head={{ id: howProjectsRun.id, label: howProjectsRun.label, title: howProjectsRun.heading }}
          steps={howProjectsRun.steps}
          tabsLabel={howProjectsRun.tabsLabel}
          stepOf={howProjectsRun.stepOf}
        />
      ) : null}
      <Cells
        head={{ id: staffId, label: staffOrProject.label, title: staffOrProject.heading, blurb: staffOrProject.body }}
        tone="day"
        cells={staffOrProject.cells}
      />
      <CloseBand
        head={{ id: close.id, label: close.label, title: close.heading, blurb: close.body }}
        doors={[close.cta]}
      />
    </NightBlocks>
  );
}
