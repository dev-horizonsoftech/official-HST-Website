import { clientWall } from "@/content/clients";
import { company } from "@/content/company";
import { engagementModels } from "@/content/engagementModels";
import { process as hiringProcess, requestTalentPage } from "@/content/hireTalent";
import { home } from "@/content/home";
import { nightHero } from "@/content/homeHero";
import { sectionVideoSource, seekerRowPicture } from "@/content/media";
import { revealedItems } from "@/components/sections/Unconfirmed";
import { clientWallEntries } from "@/lib/clients";
import { resolveText, revealFact, shown } from "@/lib/content";
import { resolveLinks } from "../HomeDoors";
import { homeFaqTabs } from "../HomeFaq";
import { Cells } from "./Cells";
import { ClientWall } from "./ClientWall";
import { CloseBand } from "./CloseBand";
import { FaqSplit } from "./FaqSplit";
import {
  DoorEmployersArt,
  DoorProfessionalsArt,
  ModelContractArt,
  ModelContractToHireArt,
  ModelDirectHireArt,
} from "./Illustrations";
import { ModelsSplit } from "./ModelsSplit";
import { NightBlocks } from "./NightBlocks";
import { ProcessBlock } from "./ProcessBlock";
import { RowList } from "./RowList";

const modelArt = {
  contract: ModelContractArt,
  "contract-to-hire": ModelContractToHireArt,
  "direct-hire": ModelDirectHireArt,
};

const fill = (template: string, name: string, slug: string) =>
  template.replace("{name}", name).replace("{slug}", slug);

const twoTone = (heading: { lead: string; rest?: string }) =>
  [heading.lead, heading.rest].filter(Boolean).join(" ");

/**
 * Home below the hero, v3 (HS-060; docs/design/v3/direction.md section 9.0): the reference's
 * blocks A to F in its order, built from the shared night blocks with Home's content. The footer
 * is global.
 */
export function NightBody() {
  const { doors, models, process: copy, seekers, faq, close, hero } = home;
  const email = revealFact(company.email);

  return (
    <NightBlocks>
      <Cells
        tone="night"
        columns={2}
        statement={{
          id: "home-statement",
          text: nightHero.statement,
          line: nightHero.statementLine,
          badges: true,
        }}
        cells={[
          { ...doors.employer, art: DoorEmployersArt },
          { ...doors.seeker, art: DoorProfessionalsArt },
        ].map((door) => ({
          label: door.label,
          title: door.heading,
          body: door.body,
          links: resolveLinks(door.links),
          art: door.art,
        }))}
      />
      {/* Absent in production until enough clients are confirmed with their marks (src/content/clients.ts). */}
      <ClientWall
        head={{ id: clientWall.home.id, label: clientWall.home.label, title: clientWall.home.heading }}
        entries={clientWallEntries()}
        listLabel={clientWall.listLabel}
        unconfirmedLabel={clientWall.unconfirmedLabel}
        pause={clientWall.pause}
      />
      <ModelsSplit
        head={{ id: `${models.id}-heading`, label: models.label, title: models.heading, blurb: models.intro }}
        video={sectionVideoSource("models")}
        items={shown(engagementModels).map((model) => ({
          key: model.slug,
          title: model.name,
          body: model.oneLine,
          art: modelArt[model.slug],
          link: {
            label: fill(models.cardLink.label, model.name, model.slug),
            href: fill(models.cardLink.href, model.name, model.slug),
          },
        }))}
      />
      <ProcessBlock
        head={{ id: `${copy.id}-heading`, label: copy.label, title: twoTone(copy.heading), blurb: copy.intro }}
        steps={shown(hiringProcess.generic).map((step) => ({
          title: step.title,
          body: resolveText(step.body),
        }))}
        tabsLabel={copy.tabsLabel}
        stepOf={copy.stepOf}
        chip={copy.chip}
      />
      <RowList
        head={{
          id: `${seekers.id}-heading`,
          label: seekers.label,
          title: twoTone(seekers.heading),
          blurb: `${seekers.blockHeading} ${seekers.blockLine}`,
        }}
        rows={seekers.rows.map((row) => ({
          title: row.label,
          kind: row.kind,
          description: row.description,
          href: row.href,
          picture: seekerRowPicture(row.icon) ?? undefined,
        }))}
        cta={seekers.cta}
        notes={revealedItems(seekers.points)}
      />
      <FaqSplit
        head={{ id: `${faq.id}-heading`, label: faq.label, title: faq.heading }}
        tabs={homeFaqTabs()}
        prompt={`${faq.blurb} ${faq.contact.prompt}`}
        cta={faq.contact.link}
        email={email}
      />
      <CloseBand
        head={{
          id: `${close.id}-heading`,
          label: close.label,
          title: requestTalentPage.h1,
          blurb: resolveText(requestTalentPage.lead),
        }}
        video={sectionVideoSource("close")}
        doors={[hero.primaryCta, hero.secondaryCta]}
      />
    </NightBlocks>
  );
}
