import { notFound } from "next/navigation";
import { skillAreasPage } from "@/content/hireTalent";
import { skillAreasPageExists, skillAreasPageIndexable } from "@/content/nav";
import { skillAreas } from "@/content/skillAreas";
import { resolveText, shown } from "@/lib/content";
import { jobSearchHref, openJobs } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { Cells, CloseBand, NightBlocks, PageHero, RowList } from "@/components/home/night";

/** Out of the search index until the gate opens (3+ confirmed areas); the route still renders in review mode. */
export const metadata = buildMetadata(skillAreasPage.meta, { noIndex: !skillAreasPageIndexable() });

const page = skillAreasPage;

/**
 * /hire-talent/skill-areas, v3 (HS-087; pages.md section 2). Exists only with 3+ confirmed skill
 * areas (C3), or in review mode; otherwise a real 404. The cells show confirmed areas only
 * (strict gate), so in review mode with none confirmed the page is the hero, the not-listed rows
 * and the close band.
 */
export default function SkillAreasPage() {
  if (!skillAreasPageExists()) notFound();

  const open = openJobs();
  const { areas, notListed, close } = page;

  return (
    <NightBlocks>
      <PageHero id="skill-areas-title" label={page.eyebrow} title={page.h1} lead={page.lead} />
      <Cells
        tone="day"
        columns={4}
        head={{ id: `${areas.id}-title`, label: areas.label, title: areas.heading }}
        cells={shown(skillAreas).map((area) => ({
          title: area.name,
          body: `${area.summary} ${page.rolesHeading}: ${area.exampleRoles.join(", ")}.`,
          links: open.some((job) => job.skillArea === area.slug)
            ? [{ label: page.jobsLinkLabel.replace("{name}", area.name), href: jobSearchHref({ skill: [area.slug] }) }]
            : [],
        }))}
      />
      <RowList
        head={{ id: `${notListed.id}-title`, label: notListed.label, title: notListed.heading, blurb: notListed.body }}
        rows={[
          { title: notListed.link.label, href: notListed.link.href },
          { title: notListed.jobsLink.label, href: notListed.jobsLink.href },
        ]}
      />
      <CloseBand
        head={{ id: close.id, label: close.label, title: close.heading, blurb: resolveText(close.body) }}
        doors={[close.cta]}
      />
    </NightBlocks>
  );
}
